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
        features: ['properties.text-rendering'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-rendering: optimizeSpeed;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.text-rendering.optimizeSpeed',
        '"optimizeSpeed" value specified as text-rendering',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-rendering',
      ),
    },
  ],
});
