

import { HomeComponent } from './pages/home/home.component';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { PantallaInicioAlumnoComponent } from './features/auth/alumno/pages/pantalla-inicio-alumno/pantalla-inicio-alumno.component';
import { PantallaInicioFormadorComponent } from './features/auth/formador/pages/pantalla-inicio-formador/pantalla-inicio-formador.component';
import { PantallaInicioAdminComponent } from './features/auth/admin/pages/pantalla-inicio-admin/pantalla-inicio-admin.component';
import { PantallaVerForoFormadorComponent } from './features/auth/formador/pages/pantalla-ver-foro-formador/pantalla-ver-foro-formador.component';
import { PantallaTemaFormadorComponent } from './features/auth/formador/pages/pantalla-tema-formador/pantalla-tema-formador.component';
import { PantallaSolicitarInstructorAlumnoComponent } from './features/auth/alumno/pages/pantalla-solicitar-instructor-alumno/pantalla-solicitar-instructor-alumno.component';
import { PantallaPerfilAlumnoComponent } from './features/auth/alumno/pages/pantalla-perfil-alumno/pantalla-perfil-alumno.component';
import { PantallaCrearForoFormadorComponent } from './features/auth/formador/pages/pantalla-crear-foro-formador/pantalla-crear-foro-formador.component';
import { PantallaVerMisForosFormadorComponent } from './features/auth/formador/pages/pantalla-ver-mis-foros-formador/pantalla-ver-mis-foros-formador.component';
import { PantallaVerEstudianteFormadorComponent } from './features/auth/formador/pages/pantalla-ver-estudiante-formador/pantalla-ver-estudiante-formador.component';
import { PantallaVerEstudianteADetalleFormadorComponent } from './features/auth/formador/pages/pantalla-ver-estudiante-adetalle-formador/pantalla-ver-estudiante-adetalle-formador.component';
import { PantallaVerUsuarioAdminComponent } from './features/auth/admin/pages/pantalla-ver-usuario-admin/pantalla-ver-usuario-admin.component';
import { PantallaSolicitarCursoFormadorComponent } from './features/auth/formador/pages/pantalla-solicitar-curso-formador/pantalla-solicitar-curso-formador.component';
import { PantallaRazonDesaprobarCursoAdminComponent } from './features/auth/admin/pages/pantalla-razon-desaprobar-curso-admin/pantalla-razon-desaprobar-curso-admin.component';
import { PantallaInscripcionACursoComponent } from './features/auth/alumno/pages/pantalla-inscripcion-a-curso/pantalla-inscripcion-a-curso.component';
import { PantallaAprobarSolicitudFormadorAdminComponent } from './features/auth/admin/pages/pantalla-aprobar-solicitud-formador-admin/pantalla-aprobar-solicitud-formador-admin.component';
import { PantallaAprobarSolicitudCursoAdminComponent } from './features/auth/admin/pages/pantalla-aprobar-solicitud-curso-admin/pantalla-aprobar-solicitud-curso-admin.component';
import { PantallaCrearCursoFormadorComponent } from './features/auth/formador/pages/pantalla-crear-curso-formador/pantalla-crear-curso-formador.component';
import { PantallaCrearExamenFormadorComponent } from './features/auth/formador/pages/pantalla-crear-examen-formador/pantalla-crear-examen-formador.component';
import { PantallaExamenDiagnosticoAlumnoComponent } from './features/auth/alumno/pages/pantalla-examen-diagnostico-alumno/pantalla-examen-diagnostico-alumno.component';
import { PantallaExamenFinalAlumnoComponent } from './features/auth/alumno/pages/pantalla-examen-final-alumno/pantalla-examen-final-alumno.component';
import { PantallaContenidoAlumnoComponent } from './features/auth/alumno/pages/pantalla-contenido-alumno/pantalla-contenido-alumno.component';
import { PantallaVerCursoDetalleAadminComponent } from './features/auth/admin/pages/pantalla-ver-curso-detalle-aadmin/pantalla-ver-curso-detalle-aadmin.component';
import { PantallaVerContenidoAdministradorComponent } from './features/auth/admin/pages/pantalla-ver-contenido-administrador/pantalla-ver-contenido-administrador.component';
import { PantallaExamenFinalAdmininistradorComponent } from './features/auth/admin/pages/pantalla-examen-final-admininistrador/pantalla-examen-final-admininistrador.component';
import { PantallaEditarCursoFormadorComponent } from './features/auth/formador/pages/pantalla-editar-curso-formador/pantalla-editar-curso-formador.component';
import { PantallaEditarExamenFormadorComponent } from './features/auth/formador/pages/pantalla-editar-examen-formador/pantalla-editar-examen-formador.component';
import { PantallaContactanosComponent } from './pages/pantalla-contactanos/pantalla-contactanos.component';
import { PantallaTicketDeSalidaFormadorComponent } from './features/auth/alumno/pages/pantalla-ticket-de-salida-formador/pantalla-ticket-de-salida-formador.component';
import { PantallaInscripcionACursoFormadorComponent } from './features/auth/formador/pages/pantalla-inscripcion-acurso-formador/pantalla-inscripcion-acurso-formador.component';
import { PantallaInscripcionACursoFormadorEditarComponent } from './features/auth/formador/pages/pantalla-inscripcion-acurso-formador-editar/pantalla-inscripcion-acurso-formador-editar.component';
import { PantallaVerMisCursosFormadorComponent } from './features/auth/formador/pages/pantalla-ver-mis-cursos-formador/pantalla-ver-mis-cursos-formador.component';
import { PantallaVerMisAlumnosFormadorComponent } from './features/auth/formador/pages/pantalla-ver-mis-alumnos-formador/pantalla-ver-mis-alumnos-formador.component';
import { PantallaVerMisAutoevaluacionFormadorComponent } from './features/auth/formador/pages/pantalla-ver-mis-autoevaluacion-formador/pantalla-ver-mis-autoevaluacion-formador.component';

//Cambiar los nombres después
export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegistroComponent },
    { path: 'contacto', component: PantallaContactanosComponent },

    //Estudiante
    { path: 'pantalla-inicio-estudiante', component: PantallaInicioAlumnoComponent },
    { path: 'pantalla-solicitar-estudiante', component: PantallaSolicitarInstructorAlumnoComponent },
    { path: 'pantalla-perfil-estudiante', component: PantallaPerfilAlumnoComponent },
    { path: 'pantalla-inscripcionACurso-estudiante/:id', component: PantallaInscripcionACursoComponent },
    { path: 'pantalla-ExamenDiagnostico', component: PantallaExamenDiagnosticoAlumnoComponent },
    { path: 'pantalla-ExamenFinal-estudiante', component: PantallaExamenFinalAlumnoComponent },
    { path: 'pantalla-contenido-estudiante/:id', component: PantallaContenidoAlumnoComponent }, //:id
    { path: 'pantalla-ticket-de-salida-alumno', component: PantallaTicketDeSalidaFormadorComponent },
    //Formador
    { path: 'pantalla-inicio-formador', component: PantallaInicioFormadorComponent },
    { path: 'pantalla-verForo-formador', component: PantallaVerForoFormadorComponent },
    { path: 'pantalla-tema-formador/:id', component: PantallaTemaFormadorComponent },
    { path: 'pantalla-crearForo-formador', component: PantallaCrearForoFormadorComponent },
    { path: 'pantalla-verMisForos-formador', component: PantallaVerMisForosFormadorComponent },
    { path: 'pantalla-verEstudiante', component: PantallaVerEstudianteFormadorComponent },
    { path: 'pantalla-verEstudianteADetalle', component: PantallaVerEstudianteADetalleFormadorComponent },
    { path: 'pantalla-solicitarCurso', component: PantallaSolicitarCursoFormadorComponent },
    { path: 'pantalla-crearCurso-formador', component: PantallaCrearCursoFormadorComponent },
    { path: 'pantalla-CrearExamen-formador', component: PantallaCrearExamenFormadorComponent },
    { path: 'pantalla-EditarCurso-formador', component: PantallaEditarCursoFormadorComponent },
    { path: 'pantalla-EditarExamen-Formador', component: PantallaEditarExamenFormadorComponent },
    { path: 'pantalla-inscripcionACurso-formador/:id', component: PantallaInscripcionACursoFormadorComponent },
    { path: 'pantalla-inscripcionACurso-formador-editar/:id', component: PantallaInscripcionACursoFormadorEditarComponent },
    { path: 'pantalla-VerMisCursos-formador', component: PantallaVerMisCursosFormadorComponent },
    { path: 'pantalla-VerMisAlumnos-formador', component: PantallaVerMisAlumnosFormadorComponent },
    { path: 'pantalla-verMisAutoevaluaciones-formador', component: PantallaVerMisAutoevaluacionFormadorComponent },



    //administrador

    { path: 'pantalla-inicio-administrador', component: PantallaInicioAdminComponent },
    { path: 'pantalla-verUsuario-administrador', component: PantallaVerUsuarioAdminComponent },
    { path: 'pantalla-razonDesaprobarCurso-administrador', component: PantallaRazonDesaprobarCursoAdminComponent },
    { path: 'pantalla-solicitudFormador-administrador', component: PantallaAprobarSolicitudFormadorAdminComponent },
    { path: 'pantalla-solicitudCurso-administrador', component: PantallaAprobarSolicitudCursoAdminComponent },
    { path: 'pantalla-verCursoaDetalle/:id', component: PantallaVerCursoDetalleAadminComponent },
    { path: 'pantalla-contenido-Administrador/:id', component: PantallaVerContenidoAdministradorComponent },
    { path: 'pantalla-ExamenFinal-administrador', component: PantallaExamenFinalAdmininistradorComponent },


];

