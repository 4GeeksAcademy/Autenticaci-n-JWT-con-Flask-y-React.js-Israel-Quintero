import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { privateCheck } from "../services/backendServices"

export const Profile = () => {

   const navigate = useNavigate()
   const [loading, setLoading] = useState(true)
   const [user, setUser] = useState(null)

   const checkToken = async () => {
      try {
         const response = await privateCheck()
         console.log(response)

         if (response) {
            setUser(response)
         } else {
            localStorage.removeItem("token")
            navigate("/")
         }
      } catch (error) {
         localStorage.removeItem("token")
         navigate("/")
      } finally {
         setLoading(false)
      }
   }

   useEffect(() => {
      if (!localStorage.getItem("token")) {
         navigate("/")
      } else {
         checkToken()
      }
   }, [])

   if (loading) {
      return (
         <div className="spinner-border text-secondary" role="status">
            <span className="visually-hidden">Loading...</span>
         </div>
      )
   }

   return (
      <>
         <div className="row mt-4 ">
            <h1 className="text-white text-center mb-3 hover-underline">Here you can see the actual topics published by your favorite blogger</h1>
            <p className="text-white text-center hover-underline">Click the buttons bellow to read about the published news</p>
            <div className="col-2 mx-auto">

               <ul className="nav nav-pills mb-3">
                  <li className="nav-item">
                     <button className="nav-link active" data-bs-toggle="pill" data-bs-target="#pills-home">
                        <i className="fa-solid fa-grip"></i>
                     </button>
                  </li>

                  <li className="nav-item">
                     <button className="nav-link" data-bs-toggle="pill" data-bs-target="#pills-profile">
                        <i className="fa-solid fa-square"></i>
                     </button>
                  </li>
               </ul>

            </div>
         </div>

         <div className="tab-content">

            {/* GRID */}
            <div className="tab-pane fade show active mx-auto" id="pills-home">

               <div className="row mt-5">

                  <div className="col-lg-3 mx-auto col-md-6">
                     <div className="ratio ratio-1x1">
                        <img className="w-40 h-40 object-fit-cover imagenGrid hover-img"
                           src="https://media.formula1.com/image/upload/t_16by9Centre/c_lfill,w_3392/q_auto/v1740000000/fom-website/2025/Ferrari/Ferrari%20SF-25%20launch%20renders/F677_still_02_v11_169.webp" />
                     </div>
                  </div>

                  <div className="col-lg-3 mx-auto col-md-6">
                     <div className="ratio ratio-1x1">
                        <img className="w-40 h-40 object-fit-cover imagenGrid hover-img"
                           src="https://sp-ao.shortpixel.ai/client/to_auto,q_glossy,ret_img,w_2048/https://campnou.de/wp-content/uploads/2024/08/Das-neue-Camp-Nou-innen-2048x1229.webp" />
                     </div>
                  </div>

                  <div className="col-lg-3 mx-auto col-md-6 ">
                     <div className="ratio ratio-1x1">
                        <img className="w-40 h-40 object-fit-cover imagenGrid hover-img"
                           src="https://interiordesignermagazine.co.uk/wp-content/uploads/2024/08/ElDepartamento_NudeProject_Ibiza_11-scaled.jpg" />
                     </div>
                  </div>

               </div>

               <div className="row mt-5">
                  <div className="col-lg-3 mx-auto col-md-6 ">
                     <div className="ratio ratio-1x1">
                        <img className="w-30 h-60 object-fit-cover imagenGrid hover-img"
                           src="https://atletico.com.br/wp-content/uploads/2024/11/54109836424_a440fe6f69_4k-scaled.jpg" />
                     </div>
                  </div>

                  <div className="col-lg-3 mx-auto col-md-6 ">
                     <div className="ratio ratio-1x1">
                        <img className="w-30 h-60 object-fit-cover imagenGrid hover-img"
                           src="https://www.valenciacf.com/public/Image/2025/8/webnoticiadanjuma_Apaisada.jpg" />
                     </div>
                  </div>

                  <div className="col-lg-3 mx-auto col-md-6 ">
                     <div className="ratio ratio-1x1">
                        <img className="w-60 h-60 object-fit-cover imagenGrid hover-img"
                           src="https://snkrdunk.s3.ap-northeast-1.amazonaws.com/en/magazine/wp-content/uploads/2024/06/21110325/Basketcase-x-New-Balance-1906AD-3.webp" />
                     </div>
                  </div>
               </div>

               <div className="row mt-5">
                  <div className="col-lg-3 mx-auto col-md-6 ">
                     <div className="ratio ratio-1x1">
                        <img className="w-60 h-60 object-fit-cover imagenGrid hover-img"
                           src="https://cdn5.travelconline.com/images/fit-in/2000x0/filters:quality(75):strip_metadata():format(webp)/https%3A%2F%2Ffrontdoor.travelconline.com%2Fimagenes%2Fw3WCjrlnf2DtGohKQs-PaIoZbemCrjpeg.jpeg" />
                     </div>
                  </div>

                  <div className="col-lg-3 mx-auto col-md-6 imagenGrid">
                     <div className="ratio ratio-1x1">
                        <img className="w-60 h-60 object-fit-cover hover-img"
                           src="https://bairesdev.mo.cloudinary.net/blog/2023/08/How-to-Choose-the-Right-Programming-Language-for-a-New-Project.jpg?tx=w_1920,q_auto" />
                     </div>
                  </div>

                  <div className="col-lg-3 mx-auto col-md-6">
                     <div className="ratio ratio-1x1">
                        <img className="w-60 h-60 object-fit-cover imagenGrid hover-img"
                           src="https://miro.medium.com/v2/resize:fit:1400/0*DxqEq3yo8FhYdxw_" />
                     </div>
                  </div>
               </div>

            </div>

            {/* COLUMNAS */}
            <div className="tab-pane fade" id="pills-profile">

               <div className="col-4 mx-auto mt-5">

                  {/* TARJETA 1 */}
                  <div className="card mx-auto h-45 w-690 mt-5 border border-secondary-subtle">
                     <div className="card-header">
                        <h3><strong>Scuderia Ferrari</strong>
                           {/* <i className="fa-sharp fa-solid fa-certificate fa-2xs"
                              style={{ color: "#74C0FC" }}></i> */}
                        </h3>
                     </div>

                     <div className="card-body">
                        <img className="object-fit-cover" width="100%"
                           src="https://media.formula1.com/image/upload/t_16by9Centre/c_lfill,w_3392/q_auto/v1740000000/fom-website/2025/Ferrari/Ferrari%20SF-25%20launch%20renders/F677_still_02_v11_169.webp" />
                        <p className="card-text"><strong>559 Likes </strong></p>
                        <p>
                           Ferrari is preparing a major upgrade push for its SF-26 car as the 2026 Formula 1 season develops, with the team focusing on improving aerodynamics and race pace after an inconsistent start to the new regulations era. Engineers believe the upcoming package could help close the gap to McLaren and Red Bull.
                           <br></br>
                             <a className="text-black" href="https://www.motorsport.com/f1/news/ferrari-switched-focus-f1-2026-april-mclaren-dominance/10780544/?utm_source=chatgpt.com">Find out more</a>
                        </p>
                      
                     </div>
                  </div>

                  {/* TARJETA 2 */}
                  <div className="card mx-auto h-45 w-45 mt-5 border border-secondary-subtle">
                     <div className="card-header">
                        <h3><strong>Spotify Camp Nou</strong>
                           {/* <i className="fa-sharp fa-solid fa-certificate fa-2xs"
                              style={{ color: "#74C0FC" }}></i> */}
                        </h3>
                     </div>

                     <div className="card-body">
                        <img width="100%"
                           src="https://sp-ao.shortpixel.ai/client/to_auto,q_glossy,ret_img,w_2048/https://campnou.de/wp-content/uploads/2024/08/Das-neue-Camp-Nou-innen-2048x1229.webp" />
                        <p className="card-text"><strong>204 Likes</strong></p>
                        <p>
                          The renovation of Spotify Camp Nou is progressing as FC Barcelona continues its massive Espai Barça project. The stadium is expected to return with increased capacity, modernized facilities, and improved fan experience, aiming to become one of the most advanced football venues in the world.
                          <br></br>
                             <a className="text-black" href="https://www.fcbarcelona.com/en/club/facilities/spotify-camp-nou">Find out more</a>
                        </p>
                     </div>
                  </div>

                  {/* TARJETA 3 */}
                  <div className="card mx-auto h-100 mt-5 w-1000 border border-secondary-subtle">
                     <div className="card-header">
                        <h3><strong>Nude Project - New Collection Drop</strong>
                           {/* <i className="fa-sharp fa-solid fa-certificate fa-2xs"
                              style={{ color: "#74C0FC" }}></i> */}
                        </h3>
                     </div>

                     <div className="card-body">
                        <img width="100%"
                           src="https://interiordesignermagazine.co.uk/wp-content/uploads/2024/08/ElDepartamento_NudeProject_Ibiza_11-scaled.jpg" />
                        <p className="card-text"><strong>8754 Likes</strong></p>
                        <p className="card-text">
                           Spanish streetwear brand Nude Project continues its rapid global growth, blending youth culture, minimalist design, and social media-driven marketing. The brand has become especially popular among Gen Z audiences across Europe and Latin America.
                           <br></br>
                             <a className="text-black" href="https://www.nude-project.com/">Find out more</a>
                        </p>
                     </div>
                  </div>

                     {/* Tarjeta 4 */}
                  <div className="card mx-auto h-100 w-1000 mt-5 border border-secondary-subtle">
                     <div className="card-header">
                        <h3><strong>Atletico Mineiro - Bernard</strong>
                           {/* <i className="fa-sharp fa-solid fa-certificate fa-2xs"
                              style={{ color: "#74C0FC" }}></i> */}
                        </h3>
                     </div>
                     <div className="card-body">
                        <img width="100%"
                           src="https://atletico.com.br/wp-content/uploads/2024/11/54109836424_a440fe6f69_4k-scaled.jpg" />
                        <p><strong>2347 Likes</strong></p>
                        <p>
                           Bernard has rejoined Atlético Mineiro, adding creativity and experience to the Brazilian side’s attacking midfield. His return is seen as a boost for the club’s ambitions in domestic and continental competitions.
                           <br></br>
                             <a className="text-black" href="https://www.espn.com/soccer/team/transfers/_/id/202/atletico-mineiro">Find out more</a>
                        </p>
                     </div>
                  </div>

                     {/* Tarjeta 5 */}
                  <div className="card mx-auto h-100 w-1000 mt-5 border border-secondary-subtle">
                     <div className="card-header">
                        <h3><strong>Valencia announces the signing of Arnaut Danjuma </strong>
                           {/* <i className="fa-sharp fa-solid fa-certificate fa-2xs"
                              style={{ color: "#74C0FC" }}></i> */}
                        </h3>
                     </div>
                     <div className="card-body">
                        <img width="100%" src="https://www.valenciacf.com/public/Image/2025/8/webnoticiadanjuma_Apaisada.jpg" />
                        <p><strong>9764 Likes</strong></p>
                        <p>
                           Valencia CF has officially announced the signing of Arnaut Danjuma (Dajuma), strengthening their attacking options with pace and versatility as they aim to improve their La Liga performance.
                           <br></br>
                             <a className="text-black" href="https://www.valenciacf.com/en/17548230888895720">Find out more</a>
                        </p>
                     </div>
                  </div>


                     {/* Tarjeta 6 */}
                  <div className="card mx-auto h-100 w-1000 mt-5 border border-secondary-subtle">
                     <div className="card-header">
                        <h3><strong>New Balance 1906A Drop</strong>
                           {/* <i className="fa-sharp fa-solid fa-certificate fa-2xs"
                              style={{ color: "#74C0FC" }}></i> */}
                        </h3>
                     </div>
                     <div className="card-body">
                        <img width="100%"
                           src="https://snkrdunk.s3.ap-northeast-1.amazonaws.com/en/magazine/wp-content/uploads/2024/06/21110325/Basketcase-x-New-Balance-1906AD-3.webp" />
                        <p><strong>5432 Likes</strong></p>
                        <p>
                           New Balance continues its strong run in lifestyle sneakers with the 1906A release, combining retro running aesthetics with modern comfort technology. The model has gained attention for its design and everyday wearability.
                           <br></br>
                             <a className="text-black" href="https://www.newbalance.com/1906">Find out more</a>
                        </p>
                     </div>
                  </div>


                     {/* Tarjeta 7 */}
                  <div className="card mx-auto h-100 w-1000 mt-5 border border-secondary-subtle">
                     <div className="card-header">
                        <h3><strong>Summer Tendency</strong>
                           {/* <i className="fa-sharp fa-solid fa-certificate fa-2xs"
                              style={{ color: "#74C0FC" }}></i> */}
                        </h3>
                     </div>
                     <div className="card-body">
                        <img width="100%"
                           src="https://cdn5.travelconline.com/images/fit-in/2000x0/filters:quality(75):strip_metadata():format(webp)/https%3A%2F%2Ffrontdoor.travelconline.com%2Fimagenes%2Fw3WCjrlnf2DtGohKQs-PaIoZbemCrjpeg.jpeg" />
                        <p><strong>7689 Likes</strong></p>
                        <p>
Panama City is becoming an increasingly popular summer travel destination thanks to its mix of beaches, skyline views, tropical climate, and cultural attractions like the Panama Canal and Casco Viejo. 
                         <br></br>
                             <a className="text-black" href="https://www.visitpanama.com/">Find out more</a>
                        </p>
                     </div>
                  </div>



                        {/* Tarjeta 7 */}
                  <div className="card mx-auto h-100 w-1000 mt-5 border border-secondary-subtle">
                     <div className="card-header">
                        <h3><strong>Getting into Tech</strong>
                           {/* <i className="fa-sharp fa-solid fa-certificate fa-2xs"
                              style={{ color: "#74C0FC" }}></i> */}
                        </h3>
                     </div>
                     <div className="card-body">
                        <img width="100%"
                           src="https://bairesdev.mo.cloudinary.net/blog/2023/08/How-to-Choose-the-Right-Programming-Language-for-a-New-Project.jpg?tx=w_1920,q_auto" />
                        <p><strong>6534 Likes</strong></p>
                        <p>
Starting a career in tech can significantly transform your life by increasing job opportunities, remote work flexibility, and earning potential. Skills in coding, data, and AI are especially in demand globally.   
                         <br></br>
                             <a className="text-black" href="https://www.codecademy.com/resources/blog/how-to-get-into-tech/">Find out more</a>
                        
                        </p>
                     </div>
                  </div>


                     {/* Tarjeta 8 */}
                  <div className="card mx-auto h-100 w-1000 mt-5 mb-5">
                     <div className="card-header">
                        <h3><strong>Level up books</strong>
                           {/* <i className="fa-sharp fa-solid fa-certificate fa-2xs"
                              style={{ color: "#74C0FC" }}></i> */}
                        </h3>
                     </div>
                     <div className="card-body">
                        <img width="100%"
                           src="https://miro.medium.com/v2/resize:fit:1400/0*DxqEq3yo8FhYdxw_" />
                        <p><strong>204 Likes</strong></p>
                        <p>
                           Self-help books remain popular for personal development, covering topics like productivity, mindset, discipline, and emotional well-being. Titles like Atomic Habits and The Power of Now continue to influence millions of readers worldwide. books.
                           <br></br>
                             <a className="text-black" href="https://www.goodreads.com/shelf/show/self-help">Find out more</a>
                        </p>
                     </div>
                  </div>

               </div>
            </div>

         </div>
      </>
   )
}