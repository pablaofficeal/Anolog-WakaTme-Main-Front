type ButtonsProps = {
    disabled?: boolean
    isLoading?: boolean
}

function Buttons({ disabled = false, isLoading = false }: ButtonsProps) {
    return (
        <div className="buttons-registers">
            <button type="submit" disabled={disabled}>
                {isLoading ? 'Login...' : 'Login'}
            </button>
        </div>
    )
}
export default Buttons
