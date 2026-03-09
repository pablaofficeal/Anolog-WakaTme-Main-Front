type ButtonsProps = {
    disabled?: boolean
    isLoading?: boolean
}

function Buttons({ disabled = false, isLoading = false }: ButtonsProps) {
    return (
        <div className="buttons-registers">
            <button type="submit" disabled={disabled}>
                {isLoading ? 'Registering...' : 'Register'}
            </button>
        </div>
    )
}
export default Buttons
