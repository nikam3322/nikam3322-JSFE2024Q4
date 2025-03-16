import Loader from './loader';

class AppLoader extends Loader {
    constructor() {
        super(process.env.API_URL, {
            apiKey: process.env.dd57b5650a834001a8b135078341226b,
        });
    }
}

export default AppLoader;
