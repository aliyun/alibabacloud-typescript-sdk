// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddImageRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON request body. The namespace, repository, and version parameters specify the image namespace, repository, and version tag, respectively. For Enterprise Edition images, you must specify imageInstance. You can set vpcId, vSwitchId, and securityGroupId based on your access requirements. The comment parameter is used to add remarks.
   * 
   * @example
   * {"namespace":"example_namespace","repository":"example_python","version":"1.0","comment":"Python data processing environment"}
   */
  body?: string;
  /**
   * @remarks
   * The name of the image.
   * 
   * This parameter is required.
   * 
   * @example
   * example_python_image
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

