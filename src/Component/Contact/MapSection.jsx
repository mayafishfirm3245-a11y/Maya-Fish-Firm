"use client";
{
  /* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d303.2330020108455!2d80.20753729703372!3d13.135270496859608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52648d72bb98a7%3A0xaf8df6beb48a166!2s24%2F20%2C%20Rajaji%20St%2C%20Kalpalayam%2C%20Lakshmi%20Puram%2C%20Kolathur%2C%20Chennai%2C%20Tamil%20Nadu%20600099!5e1!3m2!1sen!2sin!4v1775630300410!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */
}
export default function MapSection() {
  return (
    <section className="bg-white font-serif py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* MAP CONTAINER */}
        <div className="w-full h-[350px] md:h-[450px] overflow-hidden ">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d303.2330020108455!2d80.20753729703372!3d13.135270496859608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52648d72bb98a7%3A0xaf8df6beb48a166!2s24%2F20%2C%20Rajaji%20St%2C%20Kalpalayam%2C%20Lakshmi%20Puram%2C%20Kolathur%2C%20Chennai%2C%20Tamil%20Nadu%20600099!5e1!3m2!1sen!2sin!4v1775630300410!5m2!1sen!2sin"
            width="100%"
            height="100%"
            loading="lazy"
            className="border-0 w-full h-full"
            allowFullScreen=""
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
