type Breakpoints = { [key: number]: Partial<CarouselConfig> }

type SnapAlign = 'start' | 'end' | 'center' | 'center-even' | 'center-odd'

type Dir = 'rtl' | 'ltr'

type I18nKeys =
    | 'ariaNextSlide'
    | 'ariaPreviousSlide'
    | 'ariaNavigateToSlide'
    | 'ariaGallery'
    | 'iconArrowUp'
    | 'iconArrowDown'
    | 'iconArrowRight'
    | 'iconArrowLeft'
    | 'itemXofY'
interface CarouselConfig {
    itemsToShow?: number
    itemsToScroll?: number
    modelValue?: number
    transition?: number
    throttle?: number
    autoplay?: number
    snapAlign?: SnapAlign
    wrapAround?: boolean
    pauseAutoplayOnHover?: boolean
    mouseDrag?: boolean
    touchDrag?: boolean
    dir?: Dir
    breakpoints?: Breakpoints
    settings?: Partial<CarouselConfig>
    i18n?: { [key in I18nKeys]?: string }
}

type Vue3CarouselRef = {
    next: () => void;
    prev: () => void;
    slideTo: (idx: number) => void;
    data: { currentSlide: { value: number } }
}

export {Breakpoints, SnapAlign, Dir, CarouselConfig, Vue3CarouselRef}
