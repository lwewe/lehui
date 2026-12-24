import setaxios from "@/utils/setaxios";

// 获取团油免密登录URL（form-data，无参数）
export function getTuanyouLoginUrl() {
    return setaxios.post("/zhanfuma/tuanyou/login", {}, {
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" }
    });
}