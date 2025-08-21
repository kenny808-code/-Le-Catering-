import Buttons from './Buttons';

function ContactForm () {
    return(
    <form className="space-y-4">
      <input
         type="text"
          name="name"
          placeholder="Name"
          className="w-full border-b border-gray-400 font-serif text-sm focus:outline-none py-4 "
          required
      />
      <input
        type="number"
          name="people"
          placeholder="How many people"
          className="w-full border-b border-gray-400 font-serif text-sm focus:outline-none py-4"
          required
      />
      <input
         type="datetime-local"
          name="date"
          className="w-full border-b border-gray-400 font-serif text-sm focus:outline-none py-4"
          required
      />
      <input
        type="text"
        id="comment"
        className="w-full border-b border-gray-400 font-serif text-sm focus:outline-none py-4"
        placeholder="Message \ Special Requirements"
        required
      />
    <Buttons />
    </form>  
    );
}
export default ContactForm;