import {
  Control,
  FieldValues,
  Path,
  PathValue,
  useController,
  useWatch,
} from 'react-hook-form';

import formatPhoneNumber from '@/_utils/helpers/formatPhoneNumber';

import { InputControl, InputControlProps } from '@/_components/ui/Input';

type PhoneNumberInputProps<T extends FieldValues> = Omit<
  InputControlProps,
  'name'
> & {
  name: Path<T>;
  control: Control<T>;
};

const PhoneNumberInput = <T extends FieldValues>(
  props: PhoneNumberInputProps<T>
) => {
  const { name, control, ...rest } = props;

  const {
    field: { ref, value, onChange, onBlur },
    formState: { errors },
  } = useController({
    name,
    control,
    rules: {
      required: {
        value: true,
        message: 'Пожалуйста, введите ваш номер телефона',
      },
      validate: (value) => {
        const digitValue: string = value.replace(/\D/g, '');

        if (digitValue.length < 7 || digitValue.length > 15) {
          return 'Такой номер телефона не\u00A0подойдет';
        }

        return true;
      },
    },
  });
  const phoneNumberValue = useWatch({ name, control });

  return (
    <InputControl
      type="tel"
      autoComplete="tel"
      inputMode="tel"
      placeholder="+79876543210"
      ref={ref}
      value={value}
      isError={Boolean(errors[name])}
      onBlur={onBlur}
      onChange={(e) => {
        const formattedValue = formatPhoneNumber(
          e.currentTarget.value,
          phoneNumberValue
        );

        onChange(formattedValue as PathValue<T, Path<T>>);
      }}
      {...rest}
    />
  );
};

export default PhoneNumberInput;
