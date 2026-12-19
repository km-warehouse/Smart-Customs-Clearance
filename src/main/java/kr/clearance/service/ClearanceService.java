package kr.clearance.Service;

import kr.clearance.model.CustomsDeclaration;
import kr.clearance.model.TrackingStatus;
import kr.clearance.validation.CodeValidator;

public class ClearanceService {
    private final HsCodeClassifier classifier = new HsCodeClassifier();

    public String summarize(CustomsDeclaration decl) {
        boolean codeOk = CodeValidator.isValidPersonalCode(decl.getCustomsCode());
        boolean waybillOk = CodeValidator.isValidWaybill(decl.getWaybillNumber());
        String hsCode = classifier.classify(decl.getItemDescription());
        TrackingStatus status = TrackingStatus.fromWaybill(decl.getWaybillNumber());

        return String.format(
                "구분=%s | 부호검증=%s | 운송장검증=%s | HS후보=%s | 상태=%s | 알림=%s",
                decl.getDeclarantType(),
                codeOk ? "정상" : "확인필요",
                waybillOk ? "정상" : "확인필요",
                hsCode,
                status.getLabelKo(),
                decl.getNotifyChannel()
        );
    }
}
