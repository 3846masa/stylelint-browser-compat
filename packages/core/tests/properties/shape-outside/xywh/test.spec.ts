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
        features: ['properties.shape-outside'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          shape-outside: xywh;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.shape-outside.xywh',
        '"xywh" value specified as shape-outside',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/xywh',
      ),
    },
  ],
});
