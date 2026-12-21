// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAttackProtectionCountRequest extends $dara.Model {
  /**
   * @remarks
   * The type of agent to retrieve.
   * 
   * @example
   * sas
   */
  agentType?: string;
  /**
   * @remarks
   * The end time of the query, specified as a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1796016150
   */
  endTimestamp?: number;
  /**
   * @remarks
   * The start time of the query, specified as a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1796012550
   */
  startTimestamp?: number;
  static names(): { [key: string]: string } {
    return {
      agentType: 'AgentType',
      endTimestamp: 'EndTimestamp',
      startTimestamp: 'StartTimestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentType: 'string',
      endTimestamp: 'number',
      startTimestamp: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

