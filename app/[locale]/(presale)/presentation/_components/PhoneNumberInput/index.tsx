import 'react-phone-number-input/style.css';
import {
  Control,
  Controller,
  FieldValues,
  Path,
  PathValue,
} from 'react-hook-form';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';

import cn from '@/_utils/basic/cn';
import omit from '@/_utils/basic/omit';

import { InputControlProps } from '@/_components/ui/Input';

import localesNames from './data/localesNames';

import './styles.css';

type NewPhoneNumberInputProps<T extends FieldValues> = Omit<
  InputControlProps,
  'name'
> & {
  name: Path<T>;
  control: Control<T>;
};

const NewPhoneNumberInput = <T extends FieldValues>(
  props: NewPhoneNumberInputProps<T>
) => {
  const { name, control, isError, ...rest } = props;

  return (
    <Controller<T>
      name={name}
      control={control}
      rules={{
        required: { value: true, message: 'Данное поле является обязательным' },
        validate: (value) =>
          isValidPhoneNumber(value) || 'Такой номер телефона не подойдет',
      }}
      render={({ field: { ref, onChange, value } }) => (
        <PhoneInput
          ref={ref}
          value={value}
          onChange={(value) => onChange((value || '') as PathValue<T, Path<T>>)}
          defaultCountry="RU"
          placeholder="Ваш номер телефона"
          labels={localesNames}
          className={cn({ '!border-orange !bg-orange/10': isError })}
          {...omit(rest, ['value', 'onChange', 'isError'])}
        />
      )}
    />
  );
};

export default NewPhoneNumberInput;
