package kr.clearance.validation;

import java.util.regex.Pattern;

public final class CodeValidator {
    private static final Pattern PCC_PATTERN = Pattern.compile("^[Pp]\\d{12}$");
    private static final Pattern WAYBILL_PATTERN = Pattern.compile("^[A-Za-z0-9-]{8,24}$");

    private CodeValidator() {}

    public static boolean isValidPersonalCode(String code) {
        return code != null && PCC_PATTERN.matcher(code.trim()).matches();
    }

    public static boolean isValidWaybill(String waybill) {
        return waybill != null && WAYBILL_PATTERN.matcher(waybill.trim()).matches();
    }
}
