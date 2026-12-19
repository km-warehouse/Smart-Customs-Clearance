package kr.clearance;

import kr.clearance.Service.ClearanceService;
import kr.clearance.model.CustomsDeclaration;

public class ClearanceServiceTest {
    public static void main(String[] args) {
        ClearanceService service = new ClearanceService();
        CustomsDeclaration sample = new CustomsDeclaration(
                "individual",
                "P123456789012",
                "KR-20261219-01",
                "running sneakers",
                "알림톡"
        );
        String result = service.summarize(sample);
        if (!result.contains("6404")) {
            throw new AssertionError("HS 코드 분류 실패: " + result);
        }
    }
}
