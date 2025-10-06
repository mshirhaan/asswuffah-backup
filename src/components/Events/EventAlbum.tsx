import styles from "./EventAlbum.module.css";
import EventsCard from "./EventsCard/EventsCard";
import CustomSlider from "./Slider/CustomSlider";

const EventAlbum = () => {
  let eventsList = [
    {
      content: "Lecture by Sheikh Saaqib Iqbal",
      imageName: "saqib-shami.jpeg",
    },
    {
      content: "Lecture by Hafiz Ehsan Iqbal Qadri",
      imageName: "hafiz-ehsan-mahabba.avif",
    },
    {
      content: "Burda Majlis by Thwaha Thangal",
      imageName: "thwaha-thangal.avif",
    },
    {
      content:
        'Lecture by Shaykh Ibrahim Musliyar Bekal on the topic- "Knowledge is life of Islam."',
      imageName: "bekal-ustad.jpeg",
    },
    {
      content: "Assayid Khajoor Thangal - Meet and Greet",
      imageName: "khajoor-thangal.avif",
    },
  ];

  return (
    <div className={styles.eventsAlbumContainer}>
      <h2>Our Events Album</h2>
      <CustomSlider>
        {eventsList.map((event) => {
          return (
            <EventsCard content={event.content} imageName={event.imageName} />
          );
        })}
      </CustomSlider>
    </div>
  );
};

export default EventAlbum;
