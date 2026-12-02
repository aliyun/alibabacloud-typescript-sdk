// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAttacksRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the agent to retrieve. Only sas is supported.
   * 
   * @example
   * sas
   */
  agentType?: string;
  /**
   * @remarks
   * The application ID.
   * > You can call the [DescribeSasApplications](~~DescribeSasApplications~~) operation to obtain this parameter.
   * 
   * @example
   * 67e283ee866f097cf07d****
   */
  applicationId?: string;
  /**
   * @remarks
   * The ID of the attacked host.
   * 
   * @example
   * 127.0.0.1
   */
  attackHostId?: string;
  /**
   * @remarks
   * The attack type. Valid values:
   * - file_read: Arbitrary file read.
   * - sql: SQL injection.
   * - xxe: XML external entity (XXE) injection.
   * - ssrf: Malicious outbound connection.
   * - rce: Command execute.
   * - file: Malicious file read and write.
   * - thread_inject: Thread injection.
   * - file_upload: Malicious file upload.
   * - file_list: Folder traverse.
   * - memory_shell: In-memory webshell injection.
   * - jni: JNI injection.
   * - dns: Malicious DNS query.
   * - reflect: Malicious reflection invoke.
   * - file_delete: Arbitrary file deletion.
   * - jndi: JNDI injection.
   * - read_object: Deserialize sequence attack.
   * - dangerous_protocol: Dangerous protocol usage.
   * - attach: Malicious attach.
   * - expression: Expression injection.
   * - engine: DPI engine injection.
   * - beans: Malicious beans binding.
   * - classloader: Malicious class loading.
   * - jstl: JSTL arbitrary file inclusion.
   * - callable: Callback function execute.
   * - unserialize: Deserialize sequence.
   * - include: Malicious file inclusion.
   * - eval: Arbitrary code execute.
   * 
   * @example
   * sql
   */
  attackType?: string;
  /**
   * @remarks
   * The request URL.
   * 
   * @example
   * http://aliyun.com
   */
  attackUrl?: string;
  /**
   * @remarks
   * The end time. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1737216000000
   */
  endTimestamp?: number;
  /**
   * @remarks
   * The handling status. Valid values:
   * 
   * - 0: Unhandled.
   * - 1: Handled.
   * 
   * @example
   * 0
   */
  handleStatus?: number;
  /**
   * @remarks
   * The handling method. Valid values:
   * - monitor: Monitor.
   * - block: Block.
   * 
   * @example
   * block
   */
  handlerType?: string;
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * lshm-sec-waf-new-38
   */
  hostname?: string;
  /**
   * @remarks
   * The IP address in the alert event.
   * 
   * @example
   * 127.0.0.1
   */
  ip?: string;
  /**
   * @remarks
   * The language type of the request and response messages. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 4
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The process ID.
   * 
   * @example
   * 10359
   */
  pid?: string;
  /**
   * @remarks
   * The application language. Valid values:
   * - java: Java.
   * - php: PHP.
   * 
   * @example
   * java
   */
  raspType?: string;
  /**
   * @remarks
   * The region. Only cn-hangzhou is supported.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The IP address of the attacker.
   * 
   * @example
   * 127.0.0.1
   */
  remote?: string;
  /**
   * @remarks
   * The severity level of the attack. Valid values:
   * - low: Low.
   * - medium: Medium.
   * - high: High.
   * 
   * @example
   * high
   */
  severity?: string;
  /**
   * @remarks
   * The start time. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1727281449756
   */
  startTimestamp?: number;
  /**
   * @remarks
   * The unionId (employee ID) of the creator.
   * 
   * @example
   * 2d14556b77cf1bf7c696e010aaa*****
   */
  unionId?: string;
  static names(): { [key: string]: string } {
    return {
      agentType: 'AgentType',
      applicationId: 'ApplicationId',
      attackHostId: 'AttackHostId',
      attackType: 'AttackType',
      attackUrl: 'AttackUrl',
      endTimestamp: 'EndTimestamp',
      handleStatus: 'HandleStatus',
      handlerType: 'HandlerType',
      hostname: 'Hostname',
      ip: 'Ip',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      pid: 'Pid',
      raspType: 'RaspType',
      region: 'Region',
      remote: 'Remote',
      severity: 'Severity',
      startTimestamp: 'StartTimestamp',
      unionId: 'UnionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentType: 'string',
      applicationId: 'string',
      attackHostId: 'string',
      attackType: 'string',
      attackUrl: 'string',
      endTimestamp: 'number',
      handleStatus: 'number',
      handlerType: 'string',
      hostname: 'string',
      ip: 'string',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      pid: 'string',
      raspType: 'string',
      region: 'string',
      remote: 'string',
      severity: 'string',
      startTimestamp: 'number',
      unionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

