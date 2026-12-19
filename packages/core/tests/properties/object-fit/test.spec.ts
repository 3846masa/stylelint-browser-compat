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
          object-fit: contain;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.object-fit',
        '"object-fit" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit',
      ),
    },
    {
      code: stripIndent`
        #id {
          object-fit: contain;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.object-fit.contain',
        '"contain" value specified as object-fit',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit',
      ),
    },
  ],
});
