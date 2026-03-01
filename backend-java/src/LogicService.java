public class LogicService {

    public static int calculate(String gate, int a, int b) {

        switch (gate) {

            case "AND": return a & b;
            case "OR": return a | b;
            case "XOR": return a ^ b;

            case "NAND": return (a & b) == 1 ? 0 : 1;
            case "NOR": return (a | b) == 1 ? 0 : 1;
            case "XNOR": return (a ^ b) == 1 ? 0 : 1;

            case "NOT": return (a == 0) ? 1 : 0;

            default: return -1;
        }
    }
}