package kr.clearance.model;

public enum TrackingStatus {
    ARRIVED("반입"),
    BONDED("보세"),
    CLEARANCE("통관"),
    DUTY("관세"),
    DELIVERY("배송");

    private final String labelKo;

    TrackingStatus(String labelKo) {
        this.labelKo = labelKo;
    }

    public String getLabelKo() {
        return labelKo;
    }

    public static TrackingStatus fromWaybill(String waybill) {
        TrackingStatus[] values = values();
        int sum = 0;
        for (char c : waybill.toCharArray()) {
            sum += c;
        }
        return values[Math.abs(sum) % values.length];
    }
}
