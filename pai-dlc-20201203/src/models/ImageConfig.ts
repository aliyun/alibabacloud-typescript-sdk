// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageConfig extends $dara.Model {
  /**
   * @remarks
   * The image repository authentication information.
   * 
   * @example
   * YWxpeXVuMUBhbGl5dW4uY29tOnBhJnNzOndvci5k==
   */
  auth?: string;
  /**
   * @remarks
   * The image repository address.
   * 
   * @example
   * docker****registry.com
   */
  dockerRegistry?: string;
  /**
   * @remarks
   * The image pull policy for the main container. If not specified, the system default policy (usually Always) is used. Valid values: Always, Never, IfNotPresent.
   * 
   * @example
   * Always
   */
  imagePullPolicy?: string;
  /**
   * @remarks
   * The image repository password.
   * 
   * @example
   * password
   */
  password?: string;
  /**
   * @remarks
   * The image repository username.
   * 
   * @example
   * username
   */
  username?: string;
  static names(): { [key: string]: string } {
    return {
      auth: 'Auth',
      dockerRegistry: 'DockerRegistry',
      imagePullPolicy: 'ImagePullPolicy',
      password: 'Password',
      username: 'Username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auth: 'string',
      dockerRegistry: 'string',
      imagePullPolicy: 'string',
      password: 'string',
      username: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

