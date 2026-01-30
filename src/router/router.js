import { render } from "../core/render.js";
import { Login} from "../views/index.js";


export async function router() {
    const hash = location.hash || '#/login'
    const [, route, param] = hash.split('/')


    if (!user && route != 'login' || route == '') location.hash = '#/login'


    const routes = {
        'login': Login,
    }

    const routeView = routes[route]
    
    if (routeView) {
        param ? render(await routeView(param)) : render(await routeView())
    }
    else {
        render(NotFound())
    }
}