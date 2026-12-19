/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.inset-inline-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          inset-inline-end: anchor-size;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.inset-inline-end.anchor-size',
        '"anchor-size" value specified as inset-inline-end',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-end',
      ),
    },
  ],
});
