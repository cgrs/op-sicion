# Comprobar y actualizar una copia local

Al empezar una sesión con acceso a una carpeta de op-sicion o preparador, comprueba la copia antes de aplicar sus modos. Haz la comprobación una vez por sesión y repítela si la persona la pide. Si estás en un chat sin carpeta local, utiliza los enlaces públicos habituales.

## Si la carpeta pertenece a un repositorio Git

1. Identifica la raíz con `git rev-parse --show-toplevel` y confirma que contiene este proyecto. Consulta la rama, el remoto que sigue y el estado de trabajo. Puedes usar `git status --short --branch`, `git remote -v` y `git rev-parse --symbolic-full-name '@{upstream}'`. Evita mostrar credenciales que pueda contener la URL de un remoto.
2. Para una rama que sigue a un remoto conocido, consulta ese remoto con `git fetch <remoto>` y cuenta la diferencia con `git rev-list --left-right --count 'HEAD...@{upstream}'`. El primer número son los commits locales y el segundo los commits remotos que faltan. En el clon habitual de la rama principal, el remoto es `origin` y la referencia es `origin/main`. Si el remoto no es el [repositorio oficial](https://github.com/cgrs/op-sicion) ni uno que la persona haya indicado, evita consultarlo. Si la rama no sigue a ninguna referencia, puedes consultar el commit de `refs/heads/main` en el repositorio oficial y compararlo con `git rev-parse HEAD`. Si difieren, indica que hace falta identificar la rama que se quiere seguir antes de actualizar.
3. Devuelve un estado breve. Si ambos recuentos son cero, la rama coincide con la referencia que sigue. Si faltan commits remotos y no hay commits locales, ofrece el procedimiento de avance rápido. Si la rama contiene commits propios, indica si también tiene cambios remotos por incorporar. Si el remoto es un fork, distingue su estado del de la rama principal del proyecto. Si no se pudo consultar la referencia remota, indica que el estado sigue sin comprobar.
4. Si va por detrás y el directorio de trabajo está limpio, indica el comando `git merge --ff-only --no-overwrite-ignore '@{upstream}'` desde la raíz después de la consulta. Ejecútalo si la persona solicita actualizar y vuelve a comprobar el estado. Si hay cambios de trabajo, archivos que podrían sobrescribirse, una rama divergente o una revisión sin rama, conserva la copia y ayuda a revisar el estado o a preparar una copia separada. No cambies de rama ni borres, restablezcas o guardes temporalmente cambios por tu cuenta.

## Si descomprimiste un ZIP

Comprueba si puedes comparar los archivos de instrucciones que se van a usar con su copia en la rama principal oficial. Informa de los archivos que difieren y de lo que pudiste comprobar. Si no conoces la revisión del ZIP, evita declarar que la copia completa está al día.

Para actualizar, [descarga el ZIP actual](https://github.com/cgrs/op-sicion/archive/refs/heads/main.zip), descomprímelo en una carpeta nueva y abre la herramienta que uses. Conserva la carpeta anterior. Si quieres retomar allí tus fichas o tu estudio, copia los datos que necesites de `op-sicion/data/` o `preparador/data/` a la carpeta equivalente. Si ya hay datos en el destino, revisa las coincidencias antes de copiar encima.

Si el asistente carece de terminal o red, explica qué paso puede hacer la persona y ofrece continuar con los archivos locales. La comprobación de la versión del proyecto es independiente de la comprobación de convocatorias y fuentes de estudio.
