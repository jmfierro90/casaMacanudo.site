import React from 'react';
import ThematicPlaceholder from '../components/ThematicPlaceholder.jsx';

import volver from '../img/volver-btn.png'

import doorCloseSound from '../img/doorCloseSound.mp3'



class Living extends React.Component {
	

	constructor(props) {

		super(props);

		this.state = {

		};

	}
	
	componentDidMount(){
		let doorCloseSfx = new Audio(doorCloseSound)
		doorCloseSfx.volume = 0.2
		doorCloseSfx.play()
	}

	render() {
		return (
        <div className="text-center living">
            <div style={{position:"absolute", top:"3%", left:"0", cursor:"pointer"}} onClick={this.props.volver}>
				<span className="font-volver">volver</span>
				<img src={volver} width="65%" className="arrow-volver"></img>					
			</div>

			<ThematicPlaceholder className="living-placeholder" icon="📺" title="La tele está sin señal">
				El video original del living ya no está disponible. Mientras tanto, acomodate en el sillón y recorré el resto de la casa.
			</ThematicPlaceholder>

        </div>       
        )
	}
	
}

export default Living;

