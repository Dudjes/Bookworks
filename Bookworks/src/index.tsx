import { useState } from "react";

import BWButton from "./components/button";
import BWTextInput from "./components/Inputs/mainTextInput/mainTextInput";
import BWSelect from "./components/Inputs/selectInput/selectInput";
import "./index.css";

export default function Index(){
    const [controlledText, setControlledText] = useState("Controlled value");

    function hello(){
        console.log('hello')
    }
    return(
        <main className="demo-page">
            {/* Buttons */}
            <section className="demo-section">
                <h2>Buttons</h2>
                <div className="demo-row">
                    <BWButton 
                        width="120px" 
                        height="40px" 
                        variant="primary" 
                        onClick={hello}>
                        Primary
                    </BWButton>
                    <BWButton 
                        width="120px" 
                        height="40px" 
                        variant="secondary" 
                        onClick={hello}>
                        Secondary
                    </BWButton>
                    <BWButton 
                        width="120px" 
                        height="40px" 
                        variant="destructive" 
                        onClick={hello}>
                        Destructive
                    </BWButton>
                </div>
                <div className="demo-row">
                    <BWButton 
                        width="120px" 
                        height="40px" 
                        variant="primary" 
                        disabled>
                        Primary
                    </BWButton>
                    <BWButton 
                        width="120px" 
                        height="40px" 
                        variant="secondary" 
                        disabled>
                        Secondary
                    </BWButton>
                    <BWButton 
                        width="120px" 
                        height="40px" 
                        variant="destructive" 
                        disabled>
                        Destructive
                    </BWButton>
                </div>
            </section>

            {/* Inputs */}
            <section className="demo-section">
                <h2>Inputs</h2>
                <div className="demo-grid">
                    <BWTextInput
                        width="220px"
                        height="40px"
                        type="text"
                        id="title"
                        name="title"
                        label="Text"
                        placeholder="Text input"
                        required
                    />
                    <BWTextInput
                        width="220px"
                        height="40px"
                        type="password"
                        id="password"
                        name="password"
                        label="Password"
                        placeholder="Password input"
                    />
                    <BWTextInput
                        width="220px"
                        height="40px"
                        type="email"
                        id="email"
                        name="email"
                        label="Email"
                        placeholder="Email input"
                        defaultValue="reader@bookworks.test"
                    />
                    <BWTextInput
                        width="220px"
                        height="40px"
                        type="url"
                        id="website"
                        name="website"
                        label="Url"
                        placeholder="Url input"
                        defaultValue="https://bookworks.test"
                    />
                    <BWTextInput
                        width="220px"
                        height="40px"
                        type="text"
                        id="controlled"
                        name="controlled"
                        label="Controlled"
                        value={controlledText}
                        onChange={(event) => setControlledText(event.target.value)}
                    />
                    <BWTextInput
                        width="220px"
                        height="40px"
                        type="text"
                        id="children-placeholder"
                        name="children-placeholder"
                        label="Children placeholder"
                    >
                        Placeholder from children
                    </BWTextInput>
                    <BWTextInput
                        width="220px"
                        height="40px"
                        type="text"
                        id="disabled-text"
                        name="disabled-text"
                        label="Disabled text"
                        placeholder="Disabled text"
                        disabled
                    />
                    <BWTextInput
                        width="220px"
                        height="40px"
                        type="email"
                        id="disabled-email"
                        name="disabled-email"
                        label="Disabled email"
                        placeholder="Disabled email"
                        disabled
                    />
                </div>
            </section>

            {/* Selects */}
            <section className="demo-section">
                <h2>Selects</h2>
                <div className="demo-grid">
                    <BWSelect
                        width="220px"
                        height="40px"
                        label="Basic Select"
                        placeholder="Choose an option"
                        options={[
                            { id: '1', label: 'Option 1', value: 'opt1' },
                            { id: '2', label: 'Option 2', value: 'opt2' },
                            { id: '3', label: 'Option 3', value: 'opt3' }
                        ]}
                    />
                    <BWSelect
                        width="220px"
                        height="40px"
                        label="Preset Select"
                        placeholder="Choose an option"
                        defaultValue="opt2"
                        options={[
                            { id: '1', label: 'Option 1', value: 'opt1' },
                            { id: '2', label: 'Option 2', value: 'opt2' },
                            { id: '3', label: 'Option 3', value: 'opt3' }
                        ]}
                    />
                    <BWSelect
                        width="220px"
                        height="40px"
                        label="Checkable Options"
                        placeholder="Choose an option"
                        multiple
                        options={[
                            { id: '1', label: 'Option 1', value: 'opt1' },
                            { id: '2', label: 'Option 2', value: 'opt2' },
                            { id: '3', label: 'Option 3', value: 'opt3' }
                        ]}
                    />
                    <BWSelect
                        width="220px"
                        height="40px"
                        label="Disabled Select"
                        placeholder="Choose an option"
                        disabled
                        options={[
                            { id: '1', label: 'Option 1', value: 'opt1' },
                            { id: '2', label: 'Option 2', value: 'opt2' },
                            { id: '3', label: 'Option 3', value: 'opt3' }
                        ]}
                    />
                </div>
            </section>
        </main>
    )
}
