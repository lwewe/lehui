import setaxios from '@/utils/setaxios'

// ==================== 通用入口 ====================
export function scenicApi(interfaceCode, data = {}) {
    return setaxios.post('/scenic/getList', {
        interfaceCode: interfaceCode,
        data: JSON.stringify(data)
    })
}

// ==================== 景区 / 城市 ====================

// 旅游城市列表
export function getTravelAreaList(data = {}) {
    return scenicApi('findTravelArea', data)
}

// 旅游景区列表（分页）
// data: { pageNo, pageSize, cityName, poiName, longitude, latitude,
//         filtrationStar, dmSort, distanceKm, filtrationPrice }
export function getTravelScenicAreaPage(data = {}) {
    return scenicApi('findTravelScenicAreaPage', data)
}

// 景区详情
// data: { travelScenicAreaId }
export function getTravelScenicAreaDetail(data = {}) {
    return scenicApi('findTravelScenicArea', data)
}

// ==================== 景区产品 / 门票 ====================

// 景区产品详情
// data: { productIds }
export function getProductDetail(data = {}) {
    return scenicApi('findProductDetail', data)
}

// 旅游景区-门票
// data: { travelScenicAreaId }
export function getProductTicketList(data = {}) {
    return scenicApi('findProductTicketList', data)
}

// 旅游景区产品价格
// data: { productId, appointmentTime }
export function getPriceList(data = {}) {
    return scenicApi('findPriceList', data)
}

// ==================== 下单前验证 ====================

// 下单前参数验证
// data: { productId, packageId, resourceID, dateItem, quantity, price }
export function findFilloutProfile(data = {}) {
    return setaxios.post('/scenic/findFilloutProfile', data)
}

// ==================== 福利卡 ====================

// 福利卡列表
export function getCardList(data = {}) {
    return setaxios.post('/scenic/cardlist', data)
}

// 计算卡是否够支付
// data: { fulika, code, quantity, price }
export function calcPayDate(data = {}) {
    return setaxios.post('/scenic/pay_date', data)
}

// 福利卡支付
// data: { oid, ka_ids, pass, code, total }
export function flkPay(data = {}) {
    return setaxios.post('/scenic/flkpay', data)
}

// ==================== 旅客信息 ====================

// 旅客信息列表
export function getViewerList(data = {}) {
    return setaxios.post('/scenic/viewer', data)
}

// 添加旅客信息
// data: { name, type, num, phone }
export function addViewer(data = {}) {
    return setaxios.post('/scenic/addviewer', data)
}

// 查询旅客信息
// data: { id }
export function showViewer(data = {}) {
    return setaxios.post('/scenic/showviewer', data)
}

// 修改旅客信息
// data: { id, name, type, num, phone }
export function editViewer(data = {}) {
    return setaxios.post('/scenic/editviewer', data)
}

// 删除旅客信息
// data: { id }
export function delViewer(data = {}) {
    return setaxios.post('/scenic/delviewer', data)
}


export function getOrderDetail(data = {}) {
    return setaxios.post('/scenic/order', data)
}

// 支付完成回调
// data: { order_no }
export function scenicPaySuccess(data = {}) {
    return setaxios.post('/scenic/pay_success', data)
}

// 微信支付
// data: { ka_ids, openid, code, quantity, price, data, name, piaotype }
export function scenicWxPay(data = {}) {
    return setaxios.post('/scenic/wxpay', data)
}