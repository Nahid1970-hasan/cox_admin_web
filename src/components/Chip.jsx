import { StyledChip } from "./style/Chip_styled";

export const Chip = ({ label, color }) => {
    return <StyledChip color={color}>
        <span>{label}</span>
    </StyledChip>;
}