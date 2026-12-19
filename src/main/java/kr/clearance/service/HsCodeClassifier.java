
package kr.clearance.Service;

import java.util.Locale;

public class HsCodeClassifier {
    public String classify(String description) {
        if (description == null || description.isBlank()) {
            return "미분류 (품목명 입력 필요)";
        }
        String q = description.toLowerCase(Locale.ROOT);
        if (q.contains("shoe") || q.contains("sneaker") || q.contains("신발")) {
            return "6404 (방직용 섬유제 갑피 신발)";
        }
        if (q.contains("coat") || q.contains("shirt") || q.contains("의류")) {
            return "6203 / 6204 (의류)";
        }
        if (q.contains("cream") || q.contains("cosmetic") || q.contains("화장품")) {
            return "3304 (미용·기초화장품류)";
        }
        return "9999 (관세사 확인 필요)";
    }
}
