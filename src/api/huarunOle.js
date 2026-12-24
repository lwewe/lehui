import setaxios from "@/utils/setaxios";

// 获取华润OLE免密登录URL（form-data，无参数）
export function getHuarunOleLoginUrl() {
    return setaxios.post("/zhanfuma/hrole/login", {}, {
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" }
    });
}