/**
 * @todo Import `Libraries`
 */
import React, {
  createRef, forwardRef, useImperativeHandle, useEffect, useState,
} from 'react';
import { ApprovalInputFormExpose, ApprovalInputFormProps } from 'workflow/request';
import { RuleType, validationServices } from 'core/validation';
import useEFormInputStyles from '@/styles/components/_component.e-form-input';
import { Input, InputProps } from 'core/components/input';
import { Option, TagSearch, TagSearchProps } from 'core/components/tag-picker';
import { Tag, TagPickerOption } from '@fluentui/react-components';
import { DynamicFieldProps, DynamicForm, DynamicFormExpose } from 'core/field';
import {
  FormTable, FormTableExpose,
} from 'core/components/form-table';
import { DynamicObject } from 'core/type';
/**
 * @todo Import `Styles` (css files, Griffel hooks style)
 */

/**
 * @todo Import `Constants`
 */

/**
 * @todo Import, define `Interfaces`
 */
/**
 * @todo Import `Services`
 */

type EFormProps = ApprovalInputFormProps & {}

type EFormRef = ApprovalInputFormExpose & {}

type FormConfig = {
  COMPANY_CODE: InputProps;
  WORK_ORDER_DATE: InputProps;
  MAITENANCE_EQUIP_CODE:InputProps;
  MAITENANCE_ORDER_DESC:InputProps;
  WORK_ORDER_ID:TagSearchProps;
}

type FormState = {
  COMPANY_CODE: string;
  WORK_ORDER_DATE: string;
  MAITENANCE_EQUIP_CODE: string;
  MAITENANCE_ORDER_DESC: string;
}

/**
 * @todo Import `Stores`
 */

/**
 * @todo Import `Custom Hooks`
 */

/**
 * @todo Import `Components`
 */

/**
 * @todo `Main component`
 */
const EFormMaintenanceInput = forwardRef<EFormRef, EFormProps>((props, ref) => {
  /** ***************************************************************************
     * @todo Khai báo biến, hàm, khởi tạo các hooks như useState, useContext,... *
     *************************************************************************** */
  const { fields, value } = props;
  const [processing, setProcessing] = React.useState(false);
  const styles = useEFormInputStyles();

  /** Quản lý state khởi tạo cơ bản */
  const [formState, setFormState] = React.useState<FormState>({
    COMPANY_CODE: '',
    WORK_ORDER_DATE: '',
    MAITENANCE_EQUIP_CODE: '',
    MAITENANCE_ORDER_DESC: '',
  });
  /** sử dụng để validte và gte data thông qua hook ref */
  const dynamicRef = React.useRef<DynamicFormExpose | null>(null);
  const internalTableRef = React.useRef<FormTableExpose | null>(null);
  const [fieldsTable, setFieldsTable] = React.useState<DynamicFieldProps>();
  /** Lấy riêng fields để dùng ho dynamic */
  const [fieldsDynamic, setFieldsDynamic] = React.useState<DynamicFieldProps[]>([]);
  const [selectedWO, setSelectedWO] = useState<Option | null>(null);
  const [optionWO, setOptionWO] = useState<Option[]>([]);
  /** Khai báo ra các props cho thuộc tính input, tagpicker .... */
  const formConfig: FormConfig = {
    WORK_ORDER_ID: {
      label: 'WORK ORDER',
      placeholder: 'Tìm kiếm mã phiếu',
      value: '',
      multiple: false,
      renderTagList(_props: any): React.ReactElement {
        const { options } = _props;
        return (
          <>
            {
                options.map((item:any) => (
                  <TagPickerOption value={item.index} key={item.index}>
                    {item.title}
                  </TagPickerOption>
                ))
              }
          </>
        );
      },
      renderSelectedItem(_props: any): React.ReactElement {
        return (
          <Tag dismissible>
            {_props.option.title}
          </Tag>
        );
      },
      onChange(arg?: Option | Option[] | null) {
        if (arg) {
          // Khi clear selection
          setFormState((prev) => ({
            ...prev,
            COMPANY_CODE: '',
            WORK_ORDER_DATE: '',
            MAITENANCE_EQUIP_CODE: '',
            MAITENANCE_ORDER_DESC: '',
          }));
        }
        else {
          // Khi clear selection
          setFormState((prev) => ({
            ...prev,
            COMPANY_CODE: '',
            WORK_ORDER_DATE: '',
            MAITENANCE_EQUIP_CODE: '',
            MAITENANCE_ORDER_DESC: '',
          }));
        }
      },
      ref: createRef(),
    },
    COMPANY_CODE: {
      label: 'COMPANY CODE',
      type: 'text',
      value: formState.COMPANY_CODE,
      onChange(arg?: string) {
        setFormState((prevState) => ({
          ...prevState,
          COMPANY_CODE: arg || '',
        }));
      },
      required: true,
      ref: createRef(),
    },
    WORK_ORDER_DATE: {
      label: 'WORK ORDER DATE',
      type: 'text',
      value: formState.WORK_ORDER_DATE,
      onChange(arg?: string) {
        setFormState((prevState) => ({
          ...prevState,
          WORK_ORDER_DATE: arg || '',
        }));
      },
      required: true,
      ref: createRef(),
    },
    MAITENANCE_EQUIP_CODE: {
      label: 'MAITENANCE EQUIP CODE',
      type: 'text',
      value: formState.MAITENANCE_EQUIP_CODE,
      onChange(arg?: string) {
        setFormState((prevState) => ({
          ...prevState,
          MAITENANCE_EQUIP_CODE: arg || '',
        }));
      },
      required: true,
      ref: createRef(),
    },
    MAITENANCE_ORDER_DESC: {
      label: 'MAITENANCE ORDER DESC',
      type: 'text',
      value: formState.MAITENANCE_ORDER_DESC,
      onChange(arg?: string) {
        setFormState((prevState) => ({
          ...prevState,
          MAITENANCE_ORDER_DESC: arg || '',
        }));
      },
      required: true,
      ref: createRef(),
    },
  };
  /** Xử lý đẩy data của eform lên trên thằng creation */
  const getData = () => ({
    inputs: {
      ...formState,
    },
    attachments: {
    },
  });
  /** validate du lieu */
  const validateData = () => {
    /** validate du lieu */
    const isValidEForm = validationServices.validateForm(formConfig);
    const isValidDynamicForm = dynamicRef.current?.validateData();
    const isValidInternalTable = internalTableRef.current?.validateData();
    return isValidEForm && isValidDynamicForm && isValidInternalTable;
  };

  /** ***************************************************************************
     *  @todo Xử lý các hooks như useEffect, useCallback, useMemo,...            *
     **************************************************************************** */
  useImperativeHandle(ref, () => ({ getData, validateData, setProcessing }), [formConfig]);
  const FIELDS_CUSTOM = [
    'WORK_ORDER_ID',
    'COMPANY_CODE',
    'WORK_ORDER_DATE',
    'MAITENANCE_EQUIP_CODE',
    'MAITENANCE_ORDER_DESC',
    'BANG_TASK_THEO_WORKORDER',
  ];
  useEffect(() => {
    if (fields && fields.length) {
      /** *Lấy ra cho table nhập tay */
      const _fieldsTable = fields.find((item: any) => item.name === 'BANG_TASK_THEO_WORKORDER');
      if (_fieldsTable) {
        setFieldsTable(_fieldsTable);
      }

      /** Xử lý lấy ra nhưng fields dùng cho dynamic */
      const _newFields: DynamicFieldProps[] = [];
      for (let i = 0; i < fields.length; i++) {
        const field = fields[i];
        if (!FIELDS_CUSTOM.includes(field.name)) {
          _newFields.push(field);
        }
      }
      setFieldsDynamic(_newFields);
    }
  }, [fields]);
  /** ***************************************************************************
     * @todo Template                                                            *
     **************************************************************************** */
  return (
    <div className={styles.wrapper}>
      <TagSearch {...formConfig.WORK_ORDER_ID} />
      <Input {...formConfig.COMPANY_CODE} />
      <Input {...formConfig.WORK_ORDER_DATE} />
      <Input {...formConfig.MAITENANCE_EQUIP_CODE} />
      <Input {...formConfig.MAITENANCE_ORDER_DESC} />
      {
          fieldsTable
          && (
          <FormTable
            ref={internalTableRef}
            actions
            fields={fieldsTable.config?.fields}
            label={fieldsTable.label}
          />
          )
      }
      {
          fieldsDynamic
          && (
          <DynamicForm
            ref={dynamicRef}
            fields={fieldsDynamic}
          />
          )
      }
    </div>
  );
});

/**
 * @todo `Export`
 * Chỉ export những function, interface, component cần thiết.
 * Luôn có export default.
 */
export { EFormMaintenanceInput };
export default EFormMaintenanceInput;
