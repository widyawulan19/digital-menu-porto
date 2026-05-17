<div className="workflow-container">
    {workflowData.map((item, index) => (
        <div className="workflow-item" key={item.id}>

            <div className="workflow-number">
                {String(index + 1).padStart(2, "0")}
            </div>

            {index !== workflowData.length - 1 && (
                <div className="workflow-line"></div>
            )}

        </div>
    ))}
</div>

