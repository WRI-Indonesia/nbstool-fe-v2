import * as XLSX from "xlsx";
import { defineEventHandler } from "h3";
import { prisma } from "~/prisma/db";
import { translationCodeHandler } from "~/utils/error-handler";
import { HomeDto } from "~/models/cms/home.dto";

export default defineEventHandler(async (event) => {
  const translationCode = (
    getRouterParam(event, "lang") as string
  ).toLowerCase();
  translationCodeHandler(translationCode);

  const data = await prisma.cms.findFirstOrThrow({
    where: { lang: translationCode },
    select: { home: true },
  });
  const { projects, testimonials, overviews, coalitionMembers, ...home } =
    data.home as unknown as HomeDto;

  // Create a new workbook
  const workbook = XLSX.utils.book_new();

  // Function to add data to a worksheet

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const addDataToWorksheet = (sheetName: string, data: any[]): void => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  };

  // Add data to different worksheets
  addDataToWorksheet("Main", [home]);
  addDataToWorksheet("Overview", overviews);
  addDataToWorksheet(
    "Overview Feature",
    overviews.flatMap((overview) => overview.features),
  );
  addDataToWorksheet("Project", projects);
  addDataToWorksheet("Testimonial", testimonials);
  addDataToWorksheet("Coalition Member", coalitionMembers);

  // Use a buffer to store the Excel file in memory
  const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

  // Set response headers for file download
  event.node.res.setHeader(
    "Content-Disposition",
    `attachment; filename="home-${translationCode}-cms-${new Date().toLocaleDateString()}.xlsx"`,
  );
  event.node.res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  );

  // Send the buffer directly in the response
  event.node.res.end(buffer);
});
