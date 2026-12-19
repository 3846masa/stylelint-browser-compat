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
          mask-border-repeat: stretch;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.mask-border-repeat',
        '"mask-border-repeat" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-repeat',
      ),
    },
    {
      code: stripIndent`
        #id {
          mask-border-repeat: stretch;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.mask-border-repeat.stretch',
        '"stretch" value specified as mask-border-repeat',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-repeat',
      ),
    },
  ],
});
