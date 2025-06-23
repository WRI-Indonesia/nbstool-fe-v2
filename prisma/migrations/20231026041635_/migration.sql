-- CreateTable
CREATE TABLE "translation" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,

    CONSTRAINT "translation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "home" (
    "id" SERIAL NOT NULL,
    "landing_title" TEXT NOT NULL,
    "landing_desc" TEXT NOT NULL,
    "landing_primary_btn" TEXT NOT NULL,
    "overview_title" TEXT NOT NULL,
    "project_portfolio_title" TEXT NOT NULL,
    "project_portfolio_desc" TEXT NOT NULL,
    "testimonial_title" TEXT NOT NULL,
    "testimonial_sub_title" TEXT NOT NULL,
    "testimonial_desc" TEXT NOT NULL,
    "coalition_title" TEXT NOT NULL,
    "coalition_desc" TEXT NOT NULL,
    "translation_code" TEXT,

    CONSTRAINT "home_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "overview" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "home_id" INTEGER,

    CONSTRAINT "overview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "overview_feature" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "tag" TEXT NOT NULL,
    "overview_id" INTEGER,
    "img_id" INTEGER,

    CONSTRAINT "overview_feature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "overview_feature_img" (
    "id" SERIAL NOT NULL,
    "img_url" TEXT NOT NULL,
    "img_alt" TEXT NOT NULL,

    CONSTRAINT "overview_feature_img_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "testimonial" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "testimony" TEXT NOT NULL,
    "home_id" INTEGER,
    "testimonial_img_id" INTEGER,

    CONSTRAINT "testimonial_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "testimonial_img" (
    "id" SERIAL NOT NULL,
    "img_url" TEXT NOT NULL,
    "img_alt" TEXT NOT NULL,

    CONSTRAINT "testimonial_img_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "coalition_member" (
    "id" SERIAL NOT NULL,
    "img_url" TEXT NOT NULL,
    "img_alt" TEXT NOT NULL,

    CONSTRAINT "coalition_member_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "translation_code_key" ON "translation"("code");

-- CreateIndex
CREATE UNIQUE INDEX "home_translation_code_key" ON "home"("translation_code");

-- AddForeignKey
ALTER TABLE "home" ADD CONSTRAINT "home_translation_code_fkey" FOREIGN KEY ("translation_code") REFERENCES "translation"("code") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "overview" ADD CONSTRAINT "overview_home_id_fkey" FOREIGN KEY ("home_id") REFERENCES "home"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "overview_feature" ADD CONSTRAINT "overview_feature_overview_id_fkey" FOREIGN KEY ("overview_id") REFERENCES "overview"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "overview_feature" ADD CONSTRAINT "overview_feature_img_id_fkey" FOREIGN KEY ("img_id") REFERENCES "overview_feature_img"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "testimonial" ADD CONSTRAINT "testimonial_home_id_fkey" FOREIGN KEY ("home_id") REFERENCES "home"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "testimonial" ADD CONSTRAINT "testimonial_testimonial_img_id_fkey" FOREIGN KEY ("testimonial_img_id") REFERENCES "testimonial_img"("id") ON DELETE SET NULL ON UPDATE CASCADE;
