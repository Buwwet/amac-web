import { createContext, useContext, useEffect, useState } from "react"
import { useAuth } from "./AuthContext";
import { supabase } from "../lib/supabase";

const AMACContext = createContext(null);
export const useAMACContext = () => useContext(AMACContext);

export function AMACProvider({children}) {
    const {perfil} = useAuth();

    const [vacantes, setVacantes] = useState([]);

    const userId = perfil?.id;

    // Recibe todos los vacantes con datos de filtro
    const getVacantes = async (filtro) => {

        const query = supabase.from('vacantes').select(`
            *,
            perfiles (id, nombre, img_url)
        `).eq('estado', 'activa')
        .order('creada_en', {ascending: false});

        if (filtro.query) query =
        query.or(`titulo.ilike.%${filtro.query}%,ubicacion.ilike.%${filtro.query}%`)
        if (filtro.horario) query = query.eq('horario', filtro.horario)

        const { data, error } = await query;            

        if (error) console.log(error); else {
            setVacantes(data);
            return data;
        }
    }

    const getSpecificVacante = async (id) => {
        // Busqueda lineal why not

        //console.log(vacantes)
        const vac = vacantes.find((v) => v.id == id);
        if (vac != undefined) {
            return vac;
        }

        // No existe! Hay que hacer fetch
        const {data, error} = await supabase.from('vacantes').select("*, perfiles (id, nombre, img_url)")
            .eq("id", id).single();

        if (error) console.error(error); else
            return data;
    
    }

    const postularse = async (id) => {
        const {error} = await supabase.from('solicitudes')
            .insert({candidato_id: userId, vacante_id: id});

        if (error) {
            console.error(error);
            return error;
        }
    }

    const value = {
        getVacantes,
        getSpecificVacante,
        postularse
    };

    return <AMACContext.Provider value={value}>
        {children}
    </AMACContext.Provider>
}