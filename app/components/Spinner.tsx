// Imports styles
import "@/public/css/Spinner.css"
import { SpinnerPropsT } from "../types";

// Component
const Spinner = ({ title="Cargando..." }: SpinnerPropsT) => {
    return (
        <div className="flex items-center flex-col w-full">
            <div className="lds-dual-ring"></div>
            <p className="mt-3">{ title }</p>
        </div>
    )
}

export default Spinner;