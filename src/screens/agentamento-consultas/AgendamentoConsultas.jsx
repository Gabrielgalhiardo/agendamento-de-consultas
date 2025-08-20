import React, { useState, useEffect} from 'react'
import './AgendamentoConsultas.css';

function AgendamentoConsultas(){
    return(
        <div className='agendamento-container'>
            <h1>Agendamento de consultas Médicas</h1>

            <div className='agendamento-content'>
                <div className='form-container'>
                    <h2>Novo agendamento</h2>
                    <div className='form-group'>
                        <label>Paciente*:</label>
                        <input 
                        type="text"
                        name='paciente'
                        // value={FormData.paciente}
                        // onChange={handleChange} 
                        required
                        />
                    </div>

                    <div className='form-group'>
                        <label>Data*:</label>
                        <input 
                        type="date"
                        name='data'
                        // value={FormData.data}
                        // onChange={handleChange} 
                        required
                        />
                    </div>

                      <div className='form-group'>
                        <label>Horário*:</label>
                        <input 
                        type="time"
                        name='horario'
                        // value={FormData.horario}
                        // onChange={handleChange} 
                        required
                        />
                    </div>

                      <div className='form-group'>
                        <label>Especialidade*:</label>
                        <select 
                        name='especialidade'
                        // value={FormData.especialidade}
                        // onChange={handleChange} 
                        >
                        <option value="Clinico Geral">Clinico Geral</option>
                        <option value="Cardiologia">Cardiologia</option>
                        <option value="Dermatologia">Dermatologia</option>
                        <option value="Ortopedia">Ortopedia</option>
                        <option value="Pediatria">Pediatria</option>
                        </select>
                    </div>

                    <div className='form-group'>
                        <label>Observações</label>
                        <textarea 
                        name="observacoes" 
                        // value={FormData.observacoes}
                        // onChange={handleChange}
                        />
                    </div>

                    <div className='form-actions'>
                        <button 
                        type='submit' 
                        className='submit-btn'>
                        agendar
                        </button> 

                    </div>

                </div>
                
            </div>
        </div>
            

    )
    
}
export default AgendamentoConsultas;