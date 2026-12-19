package kr.clearance.model;

public class CustomsDeclaration {
    private final String declarantType;
    private final String customsCode;
    private final String waybillNumber;
    private final String itemDescription;
    private final String notifyChannel;

    public CustomsDeclaration(
            String declarantType,
            String customsCode,
            String waybillNumber,
            String itemDescription,
            String notifyChannel
    ) {
        this.declarantType = declarantType;
        this.customsCode = customsCode;
        this.waybillNumber = waybillNumber;
        this.itemDescription = itemDescription;
        this.notifyChannel = notifyChannel;
    }

    public String getDeclarantType() { return declarantType; }
    public String getCustomsCode() { return customsCode; }
    public String getWaybillNumber() { return waybillNumber; }
    public String getItemDescription() { return itemDescription; }
    public String getNotifyChannel() { return notifyChannel; }
}
