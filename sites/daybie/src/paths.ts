// 三种语言共用一套页面：英文在根路径，中文和日文各在 /zh/、/ja/ 下
import { langs } from './content';

export const langPaths = () => langs.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));
