// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ViewSchema } from "./ViewSchema";


export class View extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1744970111419
   */
  createdAt?: number;
  /**
   * @remarks
   * The creator.
   * 
   * @example
   * acs:ram::[accountId]:root
   */
  createdBy?: string;
  /**
   * @remarks
   * The view UUID.
   * 
   * @example
   * 1
   */
  id?: string;
  /**
   * @remarks
   * The view name.
   * 
   * @example
   * view_test
   */
  name?: string;
  /**
   * @remarks
   * The view owner.
   * 
   * @example
   * acs:ram::[accountId]:root
   */
  owner?: string;
  /**
   * @remarks
   * The view structure information.
   */
  schema?: ViewSchema;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1744970111419
   */
  updatedAt?: number;
  /**
   * @remarks
   * The updater.
   * 
   * @example
   * acs:ram::[accountId]:root
   */
  updatedBy?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      id: 'id',
      name: 'name',
      owner: 'owner',
      schema: 'schema',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      createdBy: 'string',
      id: 'string',
      name: 'string',
      owner: 'string',
      schema: ViewSchema,
      updatedAt: 'number',
      updatedBy: 'string',
    };
  }

  validate() {
    if(this.schema && typeof (this.schema as any).validate === 'function') {
      (this.schema as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

