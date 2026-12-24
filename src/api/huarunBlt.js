import setaxios from "@/utils/setaxios";

// 获取华润BLT免密登录URL（form-data，无参数）
export function getHuarunBltLoginUrl() {
    return setaxios.post("/zhanfuma/hrblt/login", {}, {
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" }
    });
}