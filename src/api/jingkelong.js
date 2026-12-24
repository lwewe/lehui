import setaxios from "@/utils/setaxios";

// 获取京客隆免密登录URL（form-data，无参数）
export function getJingkelongLoginUrl() {
    return setaxios.post("/zhanfuma/jingkelong/login", {}, {
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" }
    });
}