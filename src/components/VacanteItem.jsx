export default function VacanteItem({vacante}) {

    const logoEmpresa = vacante.perfiles.img_url ? <img src={vacante.perfiles.img_url} alt="Logo de empresa"/> : <></>
    
    return <div className="listado-vacante-item">
        <div className="content-vacante">
            <p className="negrita">{vacante.titulo}</p>
            {vacante.perfiles.img_url ? logoEmpresa : <p>{vacante.perfiles.nombre}</p>
}
            <p className="negrita">en {vacante.ubicacion}</p>
        </div>
        
        <a href={"/user/vacante/" + vacante.id} className="btn btn-primario">
            VER
        </a>
    </div>
}