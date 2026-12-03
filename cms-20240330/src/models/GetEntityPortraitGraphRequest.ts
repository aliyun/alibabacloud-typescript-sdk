// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEntityPortraitGraphRequest extends $dara.Model {
  /**
   * @remarks
   * Filters facts by a specific cognitive dimension. Valid values: user_input, infrastructure, compute, workload, delivery, dependency, security, resilience, and observability.
   * 
   * @example
   * infrastructure
   */
  dimension?: string;
  /**
   * @remarks
   * The fact type. Valid values: world, experience, and observation.
   * 
   * @example
   * world
   */
  factType?: string;
  /**
   * @remarks
   * The maximum number of fact nodes to return. Default value: 1000. Maximum value: 1000. Edges exist only between the returned nodes. You cannot use offset for pagination.
   * 
   * @example
   * 1000
   */
  limit?: number;
  /**
   * @remarks
   * The text used to filter facts.
   * 
   * @example
   * Node pool
   */
  q?: string;
  static names(): { [key: string]: string } {
    return {
      dimension: 'dimension',
      factType: 'factType',
      limit: 'limit',
      q: 'q',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimension: 'string',
      factType: 'string',
      limit: 'number',
      q: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

