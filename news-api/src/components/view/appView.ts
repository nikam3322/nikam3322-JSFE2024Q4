import News from './news/news';
import Sources from './sources/sources';
import { NewsItem, Source, NewsAPIResponse } from '../../types/index';

export class AppView {
    private news: News;
    private sources: Sources;

    constructor() {
        this.news = new News();
        this.sources = new Sources();
    }

    drawNews(data: { articles?: NewsItem[] }) {
        const values = data?.articles ? data?.articles : [];
        this.news.draw(values);
    }

    drawSources(data: NewsAPIResponse) {
        const values = data?.sources ?? [];
        this.sources.draw(values);
    }
}

export default AppView;
