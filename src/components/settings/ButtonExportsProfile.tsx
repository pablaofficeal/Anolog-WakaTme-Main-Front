function ButtonExportsProfile() {
    const handleExportClick = () => {
        // Implement export functionality here
        console.log('Export button clicked');
    };
    return (
        <div className="button-exports-profile">
            <button onClick={handleExportClick}>
                Export Profile Data
            </button>
        </div>
    );
}
export default ButtonExportsProfile