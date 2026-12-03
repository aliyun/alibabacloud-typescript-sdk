// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteCustomResourceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the custom resource task to delete.
   * 
   * @example
   * cr-***
   */
  customResourceId?: string;
  /**
   * @remarks
   * The business type to which the custom resource belongs.
   * 
   * @example
   * enterprise
   */
  mainBizType?: string;
  static names(): { [key: string]: string } {
    return {
      customResourceId: 'CustomResourceId',
      mainBizType: 'MainBizType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customResourceId: 'string',
      mainBizType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

