function HelloTailwind() {
    return (
        
        <div className="min-h screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
                <h1 className="text-4xl font-bold text-blue-600">
                    Hola mundo
                </h1>
                <p className="mt-4 text-gray-700">
                        Este es un componente simple usando Tailwind CSS.
                </p>
                <button
                type="primary"
                text="Primary Btton"
                onClick={() => alert('You!')}
                />
                    
                    
                    
                    </button>
            </div>            
        </div>
    )
}

export default HelloTailwind;