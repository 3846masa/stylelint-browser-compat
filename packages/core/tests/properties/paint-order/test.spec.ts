/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          paint-order: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.paint-order',
        '"paint-order" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/paint-order',
      ),
    },
    {
      code: stripIndent`
        #id {
          paint-order: normal;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.paint-order.normal',
        '"normal" value specified as paint-order',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/paint-order',
      ),
    },
  ],
});
