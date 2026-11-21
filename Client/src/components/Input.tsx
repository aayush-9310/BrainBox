

                    //   destructuring 
export function Input({placeholder, ref}: {placeholder : string; ref ?:any}){
    return <div>
        <input ref = {ref} placeholder={placeholder} type="text"  className = "px-4 py-2 border border-gray-400 rounded mb-2"  />
    </div>
}