import setaxios from '@/utils/setaxios'

// ==================== 通用入口 ====================
export function filmApi(method, data = {}) {
    return setaxios.post('/film/getList', {
        method: method,
        data: JSON.stringify(data)
    })
}

// 影片详情
export function getMovieDetail(data) {
    return filmApi('xuankua.movie.detail', data)
}
// 影片近期有排片的影院id
export function getMovieCinemaList(data) {
    return filmApi('xuankua.movie.play.cinema.list', data)
}
// 影院详情
export function getCinemaDetail(data) {
    return filmApi('xuankua.cinema.detail', data)
}
// 影院排期列表
export function getOpiList(data) {
    return filmApi('xuankua.opi.list.v2', data)
}
// 影院排期详情
export function getOpiDetail(data) {
    return filmApi('xuankua.opi.detail.v2', data)
}
// 排片座位图
export function getOpiSeat(data) {
    return filmApi('xuankua.opi.seat', data)
}

// ==================== 独立接口 ====================

// 城市列表
export function getCityList(data) {

    return setaxios.post('/film/citylist', data)
}

// 热门城市查询
export function getHotCity() {
    return setaxios.post('/film/hotcity')
}

// 首页轮播图
export function getIndexBannerList() {
    return setaxios.post('/film/sylbt')
}

// 影城-轮播图
export function getCinemaBannerList() {
    return setaxios.post('/film/yclbt')
}

// 购票/观影须知
export function getTicketNotice() {
    return setaxios.post('/film/guide')
}

// 影院列表
export function getCinemaList(data) {
    return setaxios.post('/film/cinema', {
        cityid: data.cityid,
        lng: data.lng,
        lat: data.lat,
        quid: data.quid || '',
        keyword: data.keyword || '',
        movieId: data.movieId || ''
    })
}
// 热映/待映
// 热映电影列表
export function getHitFilmList(data = {}) {
    return setaxios.post('/film/getList', {
        method: 'xuankua.movie.hot.list',
        data: JSON.stringify(data)
    })
}

// 即将上映电影列表
export function getComingMoviesList(data = {}) {
    return setaxios.post('/film/getList', {
        method: 'xuankua.movie.future.list',
        data: JSON.stringify(data)
    })
}

// ==================== 订单 ====================
export function getUnpaidOrder() {
    return setaxios.post('/film/unpayorder')
}
export function lockSeatOrder(data) {
    return setaxios.post('/film/lockseat', data)
}
export function cancelLockOrder(data) {


    return setaxios.post('/film/unlockseat', data)
}
export function getSettleOrderDetail(data) {
    return setaxios.post('/film/jsordershow', data)
}
export function getOrderDetail(data) {
    return setaxios.post('/film/orderdetail', data)
}

// ==================== 福利卡 / 支付 ====================
export function getWelfareCardList() {
    return setaxios.post('/film/card')
}
export function checkCardBalance(data) {
    return setaxios.post('/film/pay_date', data)
}
export function payByWelfareCard(data) {
    return setaxios.post('/film/flkpay', data)
}

export function wxPay(data) {
    return setaxios.post('/film/wxpay', data)
}
export function paySuccess(data) {
    return setaxios.post('/film/pay_success', data)
}
export function wxPayNotify(data) {
    return setaxios.post('/film/dy_notify', data)
}
export function filmPushOrder(data) {
    return setaxios.post('/film/pushorder', data)
}




// 会员卡券首页
export function kaquanIndex(data) {
    return setaxios.post('/kaquan/index', data)
}

// 卡券品牌
export function kaquanBrand(data) {
    return setaxios.post('/kaquan/brand', data)
}

// 卡券列表
export function kaquanList(data) {
    return setaxios.post('/kaquan/list', data)
}

// 文娱列表
export function kaquanWenyu(data) {
    return setaxios.post('/kaquan/wenyu', data)
}

// 卡券详情
export function kaquanShow(data) {
    return setaxios.post('/kaquan/show', data)
}

// 生活服务
export function kaquanShfw(data) {
    return setaxios.post('/kaquan/shfw', data)
}

// 生活服务详细页
export function kaquanDetails(data) {
    return setaxios.post('/kaquan/details', data)
}

// 福利卡列表
export function kaquanCardlist(data) {
    return setaxios.post('/kaquan/cardlist', data)
}

// 立即支付-计算卡是否够支付
export function kaquanPayDate(data) {
    return setaxios.post('/kaquan/pay_date', data)
}

// 福利卡支付
export function kaquanFlkpay(data) {
    return setaxios.post('/kaquan/flkpay', data)
}

// 微信支付
export function kaquanWxpay(data) {
    return setaxios.post('/kaquan/wxpay', data)
}

// 支付完成后检测
export function kaquanPaySuccess(data) {
    return setaxios.post('/kaquan/pay_success', data)
}

export function kqOrderDetail(data) {
    return setaxios.post('/kaquan/kqorder', data)
}