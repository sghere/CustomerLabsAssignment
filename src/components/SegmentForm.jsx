import { Button } from "./button";
import { Input } from "./input";
import { useForm, useFieldArray, Controller, Watch } from "react-hook-form";

const options = [
  { value: "first_name", label: "First Name" },
  { value: "last_name", label: "Last Name" },
  { value: "gender", label: "Gender" },
  { value: "age", label: "Age Value" },
  { value: "account_name", label: "Account Name" },
  { value: "city", label: "City Value" },
  { value: "state", label: "State Value" },
];

const SegmentForm = () => {
  const { control, register, handleSubmit, watch } = useForm({
    defaultValues: {
      segment_name: "",
      schema: [{ value: "first_name" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "schema",
  });

  const onSubmit = async (data) => {
    const formatted = {
      segment_name: data.segment_name,
      schema: data.schema.map((item) => {
        const option = options.find((o) => o.value === item.value);
        return { [item.value]: option?.label || "" };
      }),
    };
    console.log("Sending to webhook:", formatted);

    try {
      // Replace this with your webhook URL from webhook.site
      const webhookUrl =
        "https://webhook.site/6efc8d0e-4888-4607-9c6d-32cc44b2e17b";

      const response = await fetch(webhookUrl, {
        mode: "no-cors",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formatted),
      });

      if (response.ok) {
        alert("Data sent successfully!");
      } else {
        alert("Failed to send data");
      }
    } catch (error) {
      console.error("Error sending webhook:", error);
      alert("Error sending data");
    }
  };

  const schemaValues = watch("schema");

  const handleAddSchema = () => {
    const selectedValues = schemaValues.map((item) => item.value);

    const firstAvailable = options.find(
      (option) => !selectedValues.includes(option.value)
    );

    append({ value: firstAvailable ? firstAvailable.value : "" });
  };

  return (
    <div className="fixed p-4 right-0  bg-white h-full w-[30%] top-0 text-black">
      <div className="name">
        <label htmlFor="SegmentName">Enter the name of segment</label>
        <Input
          placeholder={"Name of the segment"}
          {...register("segment_name")}
        />
      </div>
      <div className="info">
        To save your segment, you need to add the schemas to build the query
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map((e, index) => {
          const selectedValues = schemaValues
            .map((item) => item.value)
            .filter((_, i) => i !== index);

          const availableOptions = options.filter(
            (option) => !selectedValues.includes(option.value)
          );
          return (
            <div className="flex">
              <select
                placeholder="select segment label"
                name="schemas"
                id="schemas"
                {...register(`schema.${index}.value`)}
              >
                {availableOptions.map((option, i) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Button variant={"outline"} onClick={() => remove(index)}>
                -
              </Button>
            </div>
          );
        })}
      </form>
      <Button variant={"outline"} onClick={handleAddSchema}>
        + Add new schema
      </Button>
      <Button onClick={handleSubmit(onSubmit)}>Submit</Button>
    </div>
  );
};

export default SegmentForm;
