// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FieldSpec extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the field is analyzable, indicating whether it can be used as a dimension column in a GROUP BY clause.
   * 
   * @example
   * true
   */
  analysable?: boolean;
  /**
   * @remarks
   * The formatting method for numerical or display values, such as KMB (thousands, millions, and billions), percent (percentage), ms, and dthms (hours:minutes:seconds).
   * 
   * @example
   * KMB
   */
  dataFormat?: string;
  /**
   * @remarks
   * The description of the business meaning of the field.
   * 
   * @example
   * Unique identifier of a transaction order
   */
  description?: string;
  /**
   * @remarks
   * The display name used for UI display. The value can contain Chinese characters.
   * 
   * @example
   * Order number
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies whether the field is filterable, indicating whether it supports index-based filtering queries.
   * 
   * @example
   * true
   */
  filterable?: boolean;
  /**
   * @remarks
   * The launch stage of the field. Valid values: preview, beta, ga, and deprecated.
   * 
   * @example
   * ga
   */
  launchStage?: string;
  /**
   * @remarks
   * The name of the field. The value must be formatted as lowercase alphanumeric characters and can include hyphens, underscores, and periods.
   * 
   * @example
   * order_id
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the field is sortable.
   * 
   * @example
   * true
   */
  orderable?: boolean;
  /**
   * @remarks
   * The short description in a single sentence, used for compact display scenarios such as lists.
   * 
   * @example
   * Order number
   */
  shortDescription?: string;
  /**
   * @remarks
   * The type of the field. Valid values: string, integer, float, boolean, time, json_object, and json_array.
   * 
   * @example
   * string
   */
  type?: string;
  /**
   * @remarks
   * The unit of the field. This unit is used only for display purposes and is not automatically converted. For example, ms is not automatically converted to s.
   * 
   * @example
   * ms
   */
  unit?: string;
  /**
   * @remarks
   * The enumeration value mapping. The key is the original value, and the value is the mapped semantic name. This is used to display the business meaning of enumeration values. For example, the value 1 of the status field is mapped to running.
   * 
   * @example
   * {
   * 	"key": "status ",
   * 	"value": "running"
   * }
   */
  valueMapping?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      analysable: 'analysable',
      dataFormat: 'data_format',
      description: 'description',
      displayName: 'display_name',
      filterable: 'filterable',
      launchStage: 'launch_stage',
      name: 'name',
      orderable: 'orderable',
      shortDescription: 'short_description',
      type: 'type',
      unit: 'unit',
      valueMapping: 'value_mapping',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysable: 'boolean',
      dataFormat: 'string',
      description: 'string',
      displayName: 'string',
      filterable: 'boolean',
      launchStage: 'string',
      name: 'string',
      orderable: 'boolean',
      shortDescription: 'string',
      type: 'string',
      unit: 'string',
      valueMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.valueMapping) {
      $dara.Model.validateMap(this.valueMapping);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

