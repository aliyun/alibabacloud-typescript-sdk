// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AppInfoListModelConfigFunctionCallingFunctionParametersPropertiesValue extends $dara.Model {
  description?: string;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

