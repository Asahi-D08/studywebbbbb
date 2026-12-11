import type { TopicNotes } from "@/content/types";
import { Callout, Code, Def } from "@/components/notes/blocks";

const notes: TopicNotes = {
  summary: {
    zh: "数据库主题涵盖关系模型与键约束、实体关系建模（ERD）与规范化（1NF–3NF）、SQL 查询与表操作，以及 HL 专属的事务 ACID 特性、并发控制、数据仓库与非关系型数据库。熟练写出规范化推导步骤和常用 SQL 查询，是数据库大题的核心拿分点。",
    en: "Databases covers the relational model and keys, entity-relationship modelling (ERDs) and normalisation (1NF–3NF), SQL querying and schema definition, plus HL-only ACID transactions, concurrency control, data warehousing and NoSQL databases. Clear normalisation steps and accurate SQL queries carry the most marks.",
  },
  sections: [
    {
      id: "relational-model",
      level: "both",
      title: { zh: "A3.1 关系数据库模型与完整性", en: "A3.1 Relational model and integrity" },
      body: {
        zh: (
          <>
            <p>相比平面文件（flat-file），关系数据库将数据拆分到多张互相关联的二维表中，大幅减少<strong>数据冗余（redundancy）</strong>与<strong>数据不一致（inconsistency）</strong>。</p>
            <table>
              <thead>
                <tr>
                  <th>术语</th>
                  <th>含义</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Table / Relation（表）</strong></td>
                  <td>对应一类实体（如 <code>Student</code>、<code>Course</code>）。</td>
                </tr>
                <tr>
                  <td><strong>Record / Tuple（记录/行）</strong></td>
                  <td>实体的一条具体实例。</td>
                </tr>
                <tr>
                  <td><strong>Field / Attribute（字段/列）</strong></td>
                  <td>实体的某项属性。</td>
                </tr>
                <tr>
                  <td><strong>Primary Key（主键）</strong></td>
                  <td>唯一标识表中每一行的字段（非空且不重复），如 <code>student_id</code>。</td>
                </tr>
                <tr>
                  <td><strong>Composite Key（复合主键）</strong></td>
                  <td>由两个或多个字段联合组成的主键（常见于多对多关联表）。</td>
                </tr>
                <tr>
                  <td><strong>Foreign Key（外键）</strong></td>
                  <td>指向另一张表主键的字段，用于建立表间关系。</td>
                </tr>
              </tbody>
            </table>
            <Def term="Referential integrity">
              参照完整性要求外键的值要么为 <code>NULL</code>，要么必须在被引用表的主键中真实存在——防止出现「孤儿记录」（例如选课表里出现不存在的学号）。
            </Def>
            <p><strong>DBMS（数据库管理系统）</strong>负责数据存储、查询优化、权限控制、备份恢复与数据字典（data dictionary，记录表结构、数据类型和约束等元数据）维护。</p>
          </>
        ),
        en: (
          <>
            <p>Compared with flat files, relational databases split data across linked tables to minimise <strong>data redundancy</strong> and <strong>inconsistency</strong>.</p>
            <table>
              <thead>
                <tr>
                  <th>Term</th>
                  <th>Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Table / Relation</strong></td>
                  <td>Represents one entity type (e.g. <code>Student</code>, <code>Course</code>).</td>
                </tr>
                <tr>
                  <td><strong>Record / Tuple</strong></td>
                  <td>A single row representing one instance of an entity.</td>
                </tr>
                <tr>
                  <td><strong>Field / Attribute</strong></td>
                  <td>A column representing one property of the entity.</td>
                </tr>
                <tr>
                  <td><strong>Primary Key (PK)</strong></td>
                  <td>Uniquely identifies every row (NOT NULL, unique), e.g. <code>student_id</code>.</td>
                </tr>
                <tr>
                  <td><strong>Composite Key</strong></td>
                  <td>A primary key made from two or more columns combined (common in junction tables).</td>
                </tr>
                <tr>
                  <td><strong>Foreign Key (FK)</strong></td>
                  <td>A column referencing the primary key of another table to link rows.</td>
                </tr>
              </tbody>
            </table>
            <Def term="Referential integrity">
              Every non-null foreign key value must match an existing primary key in the referenced table — preventing orphan records (e.g. an enrolment pointing to a non-existent student).
            </Def>
            <p>A <strong>DBMS</strong> manages storage, query execution, access control, backup/recovery and the <strong>data dictionary</strong> (metadata describing schemas, types and constraints).</p>
          </>
        ),
      },
    },
    {
      id: "erd-normalisation",
      level: "both",
      title: { zh: "A3.2 实体关系图（ERD）与规范化", en: "A3.2 ER diagrams and normalisation" },
      body: {
        zh: (
          <>
            <h3>关系基数与多对多拆分</h3>
            <ul>
              <li><strong>1:1（一对一）：</strong>如学生 ↔ 个人储物柜。</li>
              <li><strong>1:M（一对多）：</strong>如班级 → 学生（外键放在“多”的一侧）。</li>
              <li><strong>M:N（多对多）：</strong>如学生 ↔ 课程。关系数据库无法直接存储 M:N，必须引入<strong>中间关联表（junction / associative table）</strong>（如 <code>Enrolment(student_id, course_id, grade)</code>），将其拆成两个 1:M 关系。</li>
            </ul>
            <h3>未规范化表的三大异常（Anomalies）</h3>
            <ul>
              <li><strong>更新异常（Update）：</strong>同一信息重复出现，改漏一处即数据矛盾。</li>
              <li><strong>插入异常（Insertion）：</strong>没有学生选课时无法单独录入一门新课程。</li>
              <li><strong>删除异常（Deletion）：</strong>删掉最后一个选某课的学生时，把该课程的信息也意外删掉了。</li>
            </ul>
            <h3>规范化三步走（UNF → 1NF → 2NF → 3NF）</h3>
            <table>
              <thead>
                <tr>
                  <th>范式</th>
                  <th>核心规则</th>
                  <th>操作要点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1NF（第一范式）</strong></td>
                  <td>每个字段均为原子值（不可再分），无重复组，且有主键。</td>
                  <td>拆分多值列（如把「Math, CS」拆成多行）和重复属性。</td>
                </tr>
                <tr>
                  <td><strong>2NF（第二范式）</strong></td>
                  <td>满足 1NF，且消除<strong>部分依赖（partial dependency）</strong>。</td>
                  <td>针对复合主键：把只依赖主键一部分的字段拆到独立表中（如 <code>course_name</code> 只依赖 <code>course_id</code>）。</td>
                </tr>
                <tr>
                  <td><strong>3NF（第三范式）</strong></td>
                  <td>满足 2NF，且消除<strong>传递依赖（transitive dependency）</strong>。</td>
                  <td>非主键字段不能依赖另一个非主键字段（如 <code>student_id → teacher_id → teacher_room</code>，应将教师表独立）。</td>
                </tr>
              </tbody>
            </table>
            <Callout title="经典记忆口诀（3NF）">
              <p>每个非主属性都必须依赖「主键（1NF）、整个主键（2NF）、且只依赖主键（3NF）」——<em>the key, the whole key, and nothing but the key</em>。注意：过度规范化会增加多表 JOIN 次数，读密集型系统有时会适度反规范化以换取查询速度。</p>
            </Callout>
          </>
        ),
        en: (
          <>
            <h3>Relationships and resolving M:N</h3>
            <ul>
              <li><strong>1:1 (one-to-one):</strong> e.g. Student ↔ Locker.</li>
              <li><strong>1:M (one-to-many):</strong> e.g. Class → Student (place the foreign key on the “many” side).</li>
              <li><strong>M:N (many-to-many):</strong> e.g. Student ↔ Course. Relational DBs cannot implement M:N directly; resolve it into two 1:M links with a <strong>junction (associative) table</strong> such as <code>Enrolment(student_id, course_id, grade)</code>.</li>
            </ul>
            <h3>Three anomalies in unnormalised tables</h3>
            <ul>
              <li><strong>Update anomaly:</strong> Duplicated facts must be edited in multiple rows; missing one creates inconsistency.</li>
              <li><strong>Insertion anomaly:</strong> Cannot insert a new course until at least one student enrols in it.</li>
              <li><strong>Deletion anomaly:</strong> Deleting the last student in a course accidentally wipes the course details.</li>
            </ul>
            <h3>Normalisation steps (UNF → 1NF → 2NF → 3NF)</h3>
            <table>
              <thead>
                <tr>
                  <th>Form</th>
                  <th>Rule</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1NF</strong></td>
                  <td>Atomic values only, no repeating groups, primary key defined.</td>
                  <td>Split multi-valued cells (e.g. &quot;Math, CS&quot;) into separate rows.</td>
                </tr>
                <tr>
                  <td><strong>2NF</strong></td>
                  <td>In 1NF + no <strong>partial dependencies</strong>.</td>
                  <td>With composite keys, move attributes depending on only part of the key into their own table (e.g. <code>course_name</code> depends only on <code>course_id</code>).</td>
                </tr>
                <tr>
                  <td><strong>3NF</strong></td>
                  <td>In 2NF + no <strong>transitive dependencies</strong>.</td>
                  <td>Remove non-key attributes depending on other non-key attributes (e.g. <code>student_id → teacher_id → teacher_room</code> → separate <code>Teacher</code> table).</td>
                </tr>
              </tbody>
            </table>
            <Callout title="Memory hook for 3NF">
              <p>Every non-key attribute must depend on <em>the key (1NF), the whole key (2NF), and nothing but the key (3NF)</em>. Trade-off: heavy normalisation requires more table JOINs, so read-heavy workloads occasionally denormalise selectively for speed.</p>
            </Callout>
          </>
        ),
      },
    },
    {
      id: "sql-querying",
      level: "both",
      title: { zh: "A3.3 SQL 建表与查询", en: "A3.3 SQL schema and querying" },
      body: {
        zh: (
          <>
            <p>SQL 分为 <strong>DDL</strong>（数据定义语言，如 <code>CREATE TABLE</code>、<code>ALTER</code>）和 <strong>DML</strong>（数据操作语言，如 <code>SELECT</code>、<code>INSERT</code>、<code>UPDATE</code>、<code>DELETE</code>）。</p>
            <Code lang="sql">{`-- DDL：创建表并声明主键与外键
CREATE TABLE Enrolment (
  student_id INT,
  course_id  VARCHAR(10),
  score      INT CHECK (score BETWEEN 0 AND 100),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES Student(student_id)
);

-- DML：连接查询 + 分组聚合 + 过滤排序
SELECT s.name, AVG(e.score) AS avg_score
FROM Student s
INNER JOIN Enrolment e ON s.student_id = e.student_id
WHERE e.score >= 50
GROUP BY s.student_id, s.name
HAVING AVG(e.score) >= 75
ORDER BY avg_score DESC;

-- 增 / 改 / 删
INSERT INTO Student (student_id, name) VALUES (104, 'Lin');
UPDATE Enrolment SET score = 92 WHERE student_id = 104 AND course_id = 'CS';
DELETE FROM Enrolment WHERE score IS NULL;`}</Code>
            <Callout title="高频考题陷阱：WHERE vs HAVING">
              <ul>
                <li><code>WHERE</code> 在分组（<code>GROUP BY</code>）<strong>之前</strong>过滤单行，不能使用聚合函数（<code>COUNT</code>、<code>AVG</code>、<code>SUM</code>、<code>MIN</code>、<code>MAX</code>）。</li>
                <li><code>HAVING</code> 在分组<strong>之后</strong>过滤分组结果，配合聚合函数使用。</li>
                <li>判断空值必须写 <code>IS NULL</code> / <code>IS NOT NULL</code>，不能写 <code>= NULL</code>。</li>
              </ul>
            </Callout>
          </>
        ),
        en: (
          <>
            <p>SQL splits into <strong>DDL</strong> (Data Definition Language: <code>CREATE TABLE</code>, <code>ALTER</code>) and <strong>DML</strong> (Data Manipulation Language: <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>).</p>
            <Code lang="sql">{`-- DDL: define table with composite PK and FK
CREATE TABLE Enrolment (
  student_id INT,
  course_id  VARCHAR(10),
  score      INT CHECK (score BETWEEN 0 AND 100),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES Student(student_id)
);

-- DML: JOIN + GROUP BY + HAVING + ORDER BY
SELECT s.name, AVG(e.score) AS avg_score
FROM Student s
INNER JOIN Enrolment e ON s.student_id = e.student_id
WHERE e.score >= 50
GROUP BY s.student_id, s.name
HAVING AVG(e.score) >= 75
ORDER BY avg_score DESC;

-- Insert, update, delete
INSERT INTO Student (student_id, name) VALUES (104, 'Lin');
UPDATE Enrolment SET score = 92 WHERE student_id = 104 AND course_id = 'CS';
DELETE FROM Enrolment WHERE score IS NULL;`}</Code>
            <Callout title="Common SQL traps: WHERE vs HAVING">
              <ul>
                <li><code>WHERE</code> filters individual rows <strong>before</strong> <code>GROUP BY</code> and cannot take aggregate functions (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>).</li>
                <li><code>HAVING</code> filters groups <strong>after</strong> aggregation.</li>
                <li>Always test nulls with <code>IS NULL</code> / <code>IS NOT NULL</code>, never <code>= NULL</code>.</li>
              </ul>
            </Callout>
          </>
        ),
      },
    },
    {
      id: "transactions-modern-db",
      level: "hl",
      title: { zh: "A3.4 事务 ACID、数据仓库与现代数据库", en: "A3.4 ACID transactions, data warehouses and NoSQL" },
      body: {
        zh: (
          <>
            <h3>事务与 ACID 特性</h3>
            <p><strong>事务（Transaction）</strong>是一组不可分割的数据库操作（如银行转账：A 扣款 + B 入账）。必须满足 <strong>ACID</strong>：</p>
            <table>
              <thead>
                <tr>
                  <th>属性</th>
                  <th>含义</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Atomicity（原子性）</strong></td>
                  <td>要么全部成功提交（COMMIT），要么中途出错全部回滚（ROLLBACK），不存在只扣款不入账。</td>
                </tr>
                <tr>
                  <td><strong>Consistency（一致性）</strong></td>
                  <td>事务前后数据库都满足全部完整性约束（例如总余额守恒）。</td>
                </tr>
                <tr>
                  <td><strong>Isolation（隔离性）</strong></td>
                  <td>并发事务互不干扰，避免脏读、丢失更新（通过锁机制 locking 或多版本并发控制实现）。</td>
                </tr>
                <tr>
                  <td><strong>Durability（持久性）</strong></td>
                  <td>事务一旦提交，即便断电崩溃也不会丢失（借助预写日志 WAL 与持久化存储）。</td>
                </tr>
              </tbody>
            </table>
            <h3>数据仓库、数据挖掘与 NoSQL</h3>
            <ul>
              <li><strong>数据仓库（Data warehouse）：</strong>面向主题、集成、时变、非易失的历史数据中心，通过 <strong>ETL（Extract–Transform–Load）</strong> 从多个业务库（OLTP）抽取清洗数据，支持分析决策（OLAP）与<strong>数据挖掘（data mining）</strong>（发现关联规则、聚类与趋势预测）。</li>
              <li><strong>NoSQL（非关系型数据库）：</strong>包括文档型（MongoDB）、键值型（Redis）、列族型与图数据库；模式灵活（schema-less）、易于水平扩展（horizontal scaling），适合海量非结构化或高并发实时数据，但往往采用最终一致性（eventual consistency）而非严格 ACID。</li>
              <li><strong>分布式数据库：</strong>数据分片（sharding）或复制（replication）存储在多台节点上，提高可用性与吞吐，但需在一致性、可用性与分区容错间权衡（CAP 定理）。</li>
            </ul>
          </>
        ),
        en: (
          <>
            <h3>Transactions and ACID properties</h3>
            <p>A <strong>transaction</strong> is a logical unit of work (e.g. bank transfer: debit A and credit B) guaranteed by <strong>ACID</strong>:</p>
            <table>
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Guarantee</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Atomicity</strong></td>
                  <td>All steps succeed (COMMIT) or none take effect (ROLLBACK) — never half-applied.</td>
                </tr>
                <tr>
                  <td><strong>Consistency</strong></td>
                  <td>Every transaction moves the database from one valid state to another, preserving all constraints.</td>
                </tr>
                <tr>
                  <td><strong>Isolation</strong></td>
                  <td>Concurrent transactions execute without interfering with one another (via locking / MVCC), preventing lost updates and dirty reads.</td>
                </tr>
                <tr>
                  <td><strong>Durability</strong></td>
                  <td>Once committed, changes survive crashes or power loss (backed by transaction logs).</td>
                </tr>
              </tbody>
            </table>
            <h3>Data warehousing, data mining and NoSQL</h3>
            <ul>
              <li><strong>Data warehouse:</strong> Subject-oriented, integrated, time-variant, non-volatile historical store fed via <strong>ETL (Extract, Transform, Load)</strong> from live operational databases (OLTP) to support analytical queries (OLAP) and <strong>data mining</strong> (pattern discovery, association rules, forecasting).</li>
              <li><strong>NoSQL databases:</strong> Document, key-value, column-family and graph stores offer flexible schemas and easy horizontal scaling for unstructured or web-scale workloads, often trading strict ACID for eventual consistency.</li>
              <li><strong>Distributed databases:</strong> Replicate or shard data across nodes for fault tolerance and throughput, balancing consistency, availability and partition tolerance.</li>
            </ul>
          </>
        ),
      },
    },
  ],
  sources: [
    {
      label: "IBO — Computer Science guide (first assessment May 2027), Theme A3 Databases",
      href: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/computer-science/",
    },
  ],
};

export default notes;
