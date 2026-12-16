// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAccountLabelRequest extends $dara.Model {
  /**
   * @remarks
   * The label series (label key). Known valid values:
   * - **SasTest**: the label series for users in the public preview of Attack Surface Management.
   * - **CaasmTask**: the label series for users who have run CAASM.
   * The set of valid values is managed through dynamic configuration. The actual values are subject to the server.
   * 
   * This parameter is required.
   * 
   * @example
   * SasTest
   */
  labelSeries?: string;
  /**
   * @remarks
   * The list of label values. This parameter is used in conjunction with LabelSeries. You can specify up to 100 values.
   * 
   * This parameter is required.
   */
  labelTypes?: string[];
  /**
   * @remarks
   * The operation type. Valid values:
   * - **create**: Creates a label.
   * - **delete**: Deletes a label.
   * The values are case-insensitive. Other values return an invalid parameter error.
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

