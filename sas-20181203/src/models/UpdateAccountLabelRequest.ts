// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAccountLabelRequest extends $dara.Model {
  /**
   * @remarks
   * The label series, which serves as the label key. Known valid values:
   * - **SasTest**: The label series for users in the public preview of attack surface management.
   * - **CaasmTask**: The label series for users who have run CAASM tasks.
   * The set of valid values is managed by dynamic configurations. The actual values are subject to the server.
   * 
   * This parameter is required.
   * 
   * @example
   * SasTest
   */
  labelSeries?: string;
  /**
   * @remarks
   * The list of label values. This parameter is used together with LabelSeries. You can specify up to 100 label values.
   * 
   * This parameter is required.
   */
  labelTypes?: string[];
  /**
   * @remarks
   * The operation type. Valid values:
   * - **create**: Creates a label.
   * - **delete**: Deletes a label.
   * The values are case-insensitive. If you specify other values, an invalid parameter error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * create
   */
  operation?: string;
  static names(): { [key: string]: string } {
    return {
      labelSeries: 'LabelSeries',
      labelTypes: 'LabelTypes',
      operation: 'Operation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      labelSeries: 'string',
      labelTypes: { 'type': 'array', 'itemType': 'string' },
      operation: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.labelTypes)) {
      $dara.Model.validateArray(this.labelTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

